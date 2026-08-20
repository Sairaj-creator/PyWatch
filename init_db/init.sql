CREATE TABLE IF NOT EXISTS blog_posts (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    url TEXT UNIQUE NOT NULL,
    published_date DATE,
    category TEXT,              -- SECURITY / RELEASE / GENERAL
    versions TEXT[],
    cves TEXT[],
    content TEXT,
    scraped_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS scrape_log (
    id SERIAL PRIMARY KEY,
    last_run TIMESTAMP DEFAULT NOW(),
    new_posts_found INT DEFAULT 0
);
