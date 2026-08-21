# PyWatch — Python Release & Security Radar

PyWatch scrapes the official [Python Insider blog](https://blog.python.org/), classifies each
post as a **security advisory**, a **release announcement**, or **general** news, and stores the
results in Postgres. A CLI gives you a plain-text digest of what's new; a FastAPI backend +
React dashboard give you the same thing as a browsable UI.

## How it works

1. **Scrape** (`backend/src/scraper.py`) — fetches the blog homepage's post cards, then visits
   each linked post page for its title, ISO `datetime`, and full body text. The current
   blog.python.org template has no pagination, so this covers the most recent posts shown
   on the homepage (currently ~8).
2. **Classify** (`backend/src/classifier.py`) — regex over the title + body extracts
   `Python X.Y(.Z)` version mentions and `CVE-YYYY-NNNNN` identifiers, and flags security
   keywords (security, vulnerability, exploit, patch/patched). Category priority:
   SECURITY > RELEASE > GENERAL.
3. **Store** (`backend/src/db.py`) — upserts posts into Postgres (`ON CONFLICT (url) DO NOTHING`,
   so re-scraping is idempotent), and logs each scrape run's timestamp and new-post count.
4. **Digest** (`backend/src/digest.py`) — prints everything scraped since the previous run,
   grouped by category with an icon (🔴 security / 🟢 release / ⚪ general).
5. **API** (`backend/src/api.py`) — a FastAPI app exposing `/api/stats`, `/api/posts`
   (filter/search/sort/paginate), and `/api/scrape` (trigger a background scrape, rate-limited
   to once per 5 minutes).
6. **Dashboard** (`frontend/`) — a Vite + React app that consumes the API above.

## Requirements

- Docker + Docker Compose (for the backend + Postgres)
- Node.js 20+ (for the frontend dev server)
- (Only if running the backend outside Docker) Python 3.11+ and a local Postgres 15 instance

## Setup

```bash
git clone <your-fork-url>
cd pywatch
cp .env.example .env   # adjust DB credentials if you want
```

## Running the backend with Docker Compose

```bash
# build the image, start Postgres, and run one scrape
docker-compose up --build

# pull a digest of everything found since the last scrape
docker-compose run --rm pywatch --digest

# or do both in one shot
docker-compose run --rm pywatch --all

# bring up the API on http://localhost:8000
docker-compose up api
```

The `db` service auto-initializes the schema from `backend/init_db/init.sql` on first start via
Postgres's `docker-entrypoint-initdb.d` mechanism.

## Running the backend locally (without Docker)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # .venv\Scripts\activate on Windows
pip install -r requirements.txt

# point at a Postgres instance you control, e.g. via env vars or a local .env
python -m src.main --scrape
python -m src.main --digest

# or run the API directly
uvicorn src.api:app --reload --port 8000
```

## Running the frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server reads `VITE_API_URL` from `frontend/.env` (defaults to `http://localhost:8000`),
so start the backend API first.

## CLI flags

| Flag       | Effect                                              |
|------------|------------------------------------------------------|
| `--scrape` | Scrape the blog and insert any new posts             |
| `--digest` | Print everything found since the last scrape         |
| `--all`    | Scrape, then print the digest for that run           |

## API endpoints

| Endpoint       | Method | Effect                                                        |
|----------------|--------|-----------------------------------------------------------------|
| `/api/health`  | GET    | DB connectivity check                                          |
| `/api/stats`   | GET    | Post counts, last scrape time, latest version seen              |
| `/api/posts`   | GET    | List posts, filter by `category`/`search`, `sort`, paginate      |
| `/api/scrape`  | POST   | Trigger a background scrape (rate-limited to once per 5 minutes) |

## Schema

```sql
blog_posts(id, title, url UNIQUE, published_date, category, versions[], cves[], content, scraped_at)
scrape_log(id, last_run, new_posts_found)
```

## Project structure

```
pywatch/
├── docker-compose.yml
├── .env.example
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── init_db/init.sql
│   └── src/
│       ├── config.py      # env-based DB config
│       ├── scraper.py     # fetch + parse blog pages
│       ├── classifier.py  # regex-based classification
│       ├── db.py          # Postgres queries
│       ├── digest.py      # digest formatting
│       ├── api.py         # FastAPI app
│       └── main.py        # CLI entrypoint
└── frontend/               # Vite + React dashboard
    └── src/
        ├── api.js          # fetch wrappers for the backend API
        ├── App.jsx
        └── components/
```

## Notes / stretch ideas

- Not yet included: scheduled re-scraping (cron/sleep-loop container), Slack/email webhook for
  the digest, unit tests for `classifier.py`.
- If blog.python.org's template changes again, the selectors to check first are in
  `get_post_links` and `scrape_post` in `backend/src/scraper.py`.
