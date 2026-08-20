import logging
import time
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

BASE_URL = "https://blog.python.org/"

logger = logging.getLogger(__name__)


def fetch_page(url):
    resp = requests.get(url, timeout=10, headers={"User-Agent": "PyWatch/1.0"})
    resp.raise_for_status()
    return BeautifulSoup(resp.text, "html.parser")


def get_post_links(soup, base_url):
    links = []
    for h in soup.select("h3.post-title a, h2.post-title a"):
        href = h.get("href")
        if href:
            links.append(urljoin(base_url, href))
    return links


def get_next_page(soup, base_url):
    older = soup.select_one("a.blog-pager-older-link")
    if not older or not older.get("href"):
        return None
    return urljoin(base_url, older["href"])


def scrape_post(url):
    soup = fetch_page(url)
    title = soup.select_one(".post-title")
    date = soup.select_one(".date-header")
    body = soup.select_one(".post-body")
    return {
        "url": url,
        "title": title.get_text(strip=True) if title else "",
        "raw_date": date.get_text(strip=True) if date else "",
        "content": body.get_text(" ", strip=True) if body else "",
    }


def scrape_blog(max_pages=3):
    posts = []
    url = BASE_URL
    for _ in range(max_pages):
        soup = fetch_page(url)
        for link in get_post_links(soup, url):
            try:
                posts.append(scrape_post(link))
            except requests.RequestException:
                logger.warning("Failed to fetch post: %s", link, exc_info=True)
            time.sleep(1)  # be polite
        next_url = get_next_page(soup, url)
        if not next_url:
            break
        url = next_url
    return posts
