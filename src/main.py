import argparse
import logging

from src.classifier import classify, extract_date
from src.db import get_connection, get_last_run, get_posts_since, insert_post, log_run
from src.digest import print_digest
from src.scraper import scrape_blog

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")


def run_scrape(conn):
    posts = scrape_blog(max_pages=2)
    new_count = 0
    for post in posts:
        classification = classify(post["title"], post["content"])
        published_date = extract_date(post["raw_date"])
        if insert_post(conn, post, classification, published_date):
            new_count += 1
    log_run(conn, new_count)
    print(f"Scrape complete. {new_count} new posts found.")


def run_digest(conn, since_date):
    print_digest(conn, since_date, get_posts_since)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="PyWatch — Python release & security radar")
    parser.add_argument("--scrape", action="store_true", help="scrape blog.python.org and store new posts")
    parser.add_argument("--digest", action="store_true", help="print a digest of posts found since the last scrape")
    parser.add_argument("--all", action="store_true", help="scrape then print the digest")
    args = parser.parse_args()

    conn = get_connection()
    try:
        # capture the digest cutoff before scraping updates scrape_log
        since_date = get_last_run(conn) if (args.digest or args.all) else None

        if args.scrape or args.all:
            run_scrape(conn)
        if args.digest or args.all:
            run_digest(conn, since_date)
    finally:
        conn.close()
