# PyWatch — Python Release & Security Radar

PyWatch scrapes the official [Python Insider blog](https://blog.python.org/), classifies each
post as a **security advisory**, a **release announcement**, or **general** news, and stores the
results in Postgres so you can pull a digest of what's new since your last check.

## How it works

1. **Scrape** (`src/scraper.py`) — fetches the blog homepage's post cards, then visits each
   linked post page for its title, ISO `datetime`, and full body text. The current
   blog.python.org template has no pagination, so this covers the most recent posts shown
   on the homepage (currently ~8).
2. **Classify** (`src/classifier.py`) — regex over the title + body extracts `Python X.Y(.Z)`
   version mentions and `CVE-YYYY-NNNNN` identifiers, and flags security keywords
   (security, vulnerability, exploit, patch/patched). Category priority: SECURITY > RELEASE > GENERAL.
3. **Store** (`src/db.py`) — upserts posts into Postgres (`ON CONFLICT (url) DO NOTHING`, so
   re-scraping is idempotent), and logs each scrape run's timestamp and new-post count.
4. **Digest** (`src/digest.py`) — prints everything scraped since the previous run, grouped
   by category with an icon (🔴 security / 🟢 release / ⚪ general).

## Requirements

- Docker + Docker Compose
- (Only if running outside Docker) Python 3.11+ and a local Postgres 15 instance

## Setup

```bash
git clone <your-fork-url>
cd pywatch
cp .env.example .env   # adjust DB credentials if you want
```

## Running with Docker Compose

```bash
# build the image, start Postgres, and run one scrape
docker-compose up --build

# pull a digest of everything found since the last scrape
docker-compose run --rm pywatch --digest

# or do both in one shot
docker-compose run --rm pywatch --all
```

The `db` service auto-initializes the schema from `init_db/init.sql` on first start via
Postgres's `docker-entrypoint-initdb.d` mechanism.

## Running locally (without Docker)

```bash
python -m venv .venv
source .venv/bin/activate   # .venv\Scripts\activate on Windows
pip install -r requirements.txt

# point at a Postgres instance you control, e.g. via env vars or a local .env
python -m src.main --scrape
python -m src.main --digest
```

## CLI flags

| Flag       | Effect                                              |
|------------|------------------------------------------------------|
| `--scrape` | Scrape the blog and insert any new posts             |
| `--digest` | Print everything found since the last scrape         |
| `--all`    | Scrape, then print the digest for that run           |

## Schema

```sql
blog_posts(id, title, url UNIQUE, published_date, category, versions[], cves[], content, scraped_at)
scrape_log(id, last_run, new_posts_found)
```

## Project structure

```
pywatch/
├── docker-compose.yml
├── Dockerfile
├── requirements.txt
├── .env.example
├── init_db/init.sql
└── src/
    ├── config.py      # env-based DB config
    ├── scraper.py     # fetch + parse blog pages
    ├── classifier.py  # regex-based classification
    ├── db.py          # Postgres queries
    ├── digest.py       # digest formatting
    └── main.py        # CLI entrypoint
```

## Notes / stretch ideas

- Not yet included: scheduled re-scraping (cron/sleep-loop container), Slack/email webhook for
  the digest, a small Flask/FastAPI `/digest` endpoint, and unit tests for `classifier.py`.
- If blog.python.org's template changes again, the selectors to check first are in
  `get_post_links` and `scrape_post` in `src/scraper.py`.
