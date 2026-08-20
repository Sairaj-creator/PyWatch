import re
from datetime import datetime

VERSION_PATTERN = re.compile(r'Python (\d+\.\d+(?:\.\d+)?)')
CVE_PATTERN = re.compile(r'CVE-\d{4}-\d{4,7}')
SECURITY_KEYWORDS = re.compile(r'\b(security|vulnerability|exploit|patch(ed)?)\b', re.IGNORECASE)

DATE_PATTERN = re.compile(r'([A-Za-z]+ \d{1,2}, \d{4})')


def extract_date(raw_date):
    # e.g. "Wednesday, August 19, 2026" -> date object
    match = DATE_PATTERN.search(raw_date)
    if not match:
        return None
    try:
        return datetime.strptime(match.group(1), "%B %d, %Y").date()
    except ValueError:
        return None


def classify(title, content):
    text = f"{title} {content}"
    versions = VERSION_PATTERN.findall(text)
    cves = CVE_PATTERN.findall(text)
    is_security = bool(cves) or bool(SECURITY_KEYWORDS.search(text))

    if is_security:
        category = "SECURITY"
    elif versions:
        category = "RELEASE"
    else:
        category = "GENERAL"

    return {
        "category": category,
        "versions": sorted(set(versions)),
        "cves": sorted(set(cves)),
    }
