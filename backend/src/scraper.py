import logging
from datetime import date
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
    for card in soup.select(".post-card"):
        a = card.select_one("a.block")
        if a and a.get("href"):
            links.append(urljoin(base_url, a["href"]))
    return links


def _parse_iso_date(datetime_attr):
    if not datetime_attr:
        return None
    try:
        return date.fromisoformat(datetime_attr[:10])
    except ValueError:
        return None


def scrape_post(url):
    soup = fetch_page(url)
    article = soup.select_one("article.prose")
    if article is None:
        return {"url": url, "title": "", "published_date": None, "content": ""}

    header = article.select_one("header")
    title = ""
    published_date = None
    if header is not None:
        h1 = header.select_one("h1")
        title = h1.get_text(strip=True) if h1 else ""
        time_el = header.select_one("time")
        published_date = _parse_iso_date(time_el.get("datetime")) if time_el else None
        header.decompose()

    content = article.get_text(" ", strip=True)

    return {
        "url": url,
        "title": title,
        "published_date": published_date,
        "content": content,
    }


def scrape_blog(max_pages=3):
    # The current blog.python.org template exposes no pagination — the
    # homepage lists only its most recent posts, so there is nothing to page into.
    posts = []
    soup = fetch_page(BASE_URL)
    for link in get_post_links(soup, BASE_URL):
        try:
            posts.append(scrape_post(link))
        except requests.RequestException:
            logger.warning("Failed to fetch post: %s", link, exc_info=True)
    return posts
