import psycopg2

from src.config import DB_CONFIG


def get_connection():
    return psycopg2.connect(**DB_CONFIG)


def insert_post(conn, post, classification, published_date):
    with conn.cursor() as cur:
        cur.execute("""
            INSERT INTO blog_posts (title, url, published_date, category, versions, cves, content)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            ON CONFLICT (url) DO NOTHING
            RETURNING id;
        """, (
            post["title"], post["url"], published_date,
            classification["category"], classification["versions"],
            classification["cves"], post["content"]
        ))
        inserted = cur.fetchone()
        conn.commit()
        return inserted is not None


def log_run(conn, new_count):
    with conn.cursor() as cur:
        cur.execute("INSERT INTO scrape_log (new_posts_found) VALUES (%s);", (new_count,))
        conn.commit()


def get_last_run(conn):
    with conn.cursor() as cur:
        cur.execute("SELECT last_run FROM scrape_log ORDER BY last_run DESC LIMIT 1;")
        row = cur.fetchone()
        return row[0] if row else None


def get_posts_since(conn, since_date):
    with conn.cursor() as cur:
        cur.execute("""
            SELECT title, category, versions, cves, url
            FROM blog_posts
            WHERE %s::timestamp IS NULL OR scraped_at > %s
            ORDER BY category, published_date DESC;
        """, (since_date, since_date))
        return cur.fetchall()
