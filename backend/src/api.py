import subprocess
from datetime import datetime, timedelta, date
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import psycopg2.pool
from enum import Enum
from bs4 import BeautifulSoup
from src.config import DB_CONFIG

try:
    db_pool = psycopg2.pool.ThreadedConnectionPool(1, 20, **DB_CONFIG)
except Exception as e:
    print(f"Error connecting to database pool: {e}")
    db_pool = None

app = FastAPI(title="PyWatch Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class CategoryEnum(str, Enum):
    SECURITY = "SECURITY"
    RELEASE = "RELEASE"
    GENERAL = "GENERAL"

class SortEnum(str, Enum):
    newest = "newest"
    oldest = "oldest"

class StatsOut(BaseModel):
    last_scraped: Optional[datetime] = None
    total_posts: int
    security_alerts: int
    releases: int
    latest_version: Optional[str] = None

class PostOut(BaseModel):
    id: int
    title: str
    url: str
    published_date: Optional[date] = None
    category: str
    versions: List[str]
    cves: List[str]
    excerpt: str

@app.get("/api/health")
def health_check():
    if db_pool is None:
        raise HTTPException(status_code=503, detail="Database pool not initialized")
    
    conn = None
    try:
        conn = db_pool.getconn()
        with conn.cursor() as cur:
            cur.execute("SELECT 1;")
        return {"status": "ok", "db_connected": True}
    except Exception as e:
        raise HTTPException(status_code=503, detail=str(e))
    finally:
        if conn:
            db_pool.putconn(conn)

@app.get("/api/stats", response_model=StatsOut)
def get_stats():
    if db_pool is None:
        raise HTTPException(status_code=503, detail="Database pool not initialized")

    conn = None
    try:
        conn = db_pool.getconn()
        with conn.cursor() as cur:
            cur.execute("SELECT last_run FROM scrape_log ORDER BY last_run DESC LIMIT 1;")
            last_scraped_row = cur.fetchone()
            last_scraped = last_scraped_row[0] if last_scraped_row else None
            
            cur.execute("SELECT COUNT(*) FROM blog_posts;")
            total_posts = cur.fetchone()[0]
            
            cur.execute("SELECT COUNT(*) FROM blog_posts WHERE category = 'SECURITY';")
            security_alerts = cur.fetchone()[0]
            
            cur.execute("SELECT COUNT(*) FROM blog_posts WHERE category = 'RELEASE';")
            releases = cur.fetchone()[0]
            
            cur.execute("SELECT unnest(versions) FROM blog_posts;")
            versions_rows = cur.fetchall()
            
            latest_version = None
            if versions_rows:
                all_versions = {row[0] for row in versions_rows if row[0]}
                if all_versions:
                    def parse_version(v_str):
                        parts = []
                        for part in v_str.split('.'):
                            num = ''.join(c for c in part if c.isdigit())
                            parts.append(int(num) if num else 0)
                        return tuple(parts)
                    
                    latest_version = sorted(all_versions, key=parse_version, reverse=True)[0]
                    
        return StatsOut(
            last_scraped=last_scraped,
            total_posts=total_posts,
            security_alerts=security_alerts,
            releases=releases,
            latest_version=latest_version
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if conn:
            db_pool.putconn(conn)


@app.get("/api/posts", response_model=List[PostOut])
def get_posts(
    category: Optional[CategoryEnum] = None,
    search: Optional[str] = None,
    sort: SortEnum = Query(SortEnum.newest),
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0)
):
    if db_pool is None:
        raise HTTPException(status_code=503, detail="Database pool not initialized")

    conn = None
    try:
        conn = db_pool.getconn()
        with conn.cursor() as cur:
            query = "SELECT id, title, url, published_date, category, versions, cves, content FROM blog_posts WHERE 1=1"
            params = []
            
            if category:
                query += " AND category = %s"
                params.append(category.value)
                
            if search:
                query += " AND title ILIKE %s"
                params.append(f"%{search}%")
                
            if sort == SortEnum.newest:
                query += " ORDER BY published_date DESC"
            else:
                query += " ORDER BY published_date ASC"
                
            query += " LIMIT %s OFFSET %s"
            params.extend([limit, offset])
            
            cur.execute(query, params)
            rows = cur.fetchall()
            
            results = []
            for row in rows:
                id_, title, url, published_date, category_val, versions, cves, content = row
                
                if content:
                    text_content = BeautifulSoup(content, "html.parser").get_text()
                    excerpt = text_content[:150]
                    if len(text_content) > 150:
                        excerpt += "..."
                else:
                    excerpt = ""
                
                results.append(PostOut(
                    id=id_,
                    title=title,
                    url=url,
                    published_date=published_date,
                    category=category_val,
                    versions=versions if versions else [],
                    cves=cves if cves else [],
                    excerpt=excerpt
                ))
                
            return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if conn:
            db_pool.putconn(conn)

last_scrape_time = None

def run_scrape_task():
    try:
        subprocess.run(["python", "-m", "src.main", "--scrape"], check=True)
    except Exception as e:
        print(f"Scrape task failed: {e}")

@app.post("/api/scrape")
def trigger_scrape(background_tasks: BackgroundTasks):
    global last_scrape_time
    now = datetime.now()
    if last_scrape_time and (now - last_scrape_time) < timedelta(minutes=5):
        raise HTTPException(status_code=429, detail="Scrape already triggered recently. Please wait.")
    
    last_scrape_time = now
    background_tasks.add_task(run_scrape_task)
    return {"status": "started"}
