import re

VERSION_PATTERN = re.compile(r'Python (\d+\.\d+(?:\.\d+)?)')
CVE_PATTERN = re.compile(r'CVE-\d{4}-\d{4,7}')
SECURITY_KEYWORDS = re.compile(r'\b(security|vulnerability|exploit|patch(ed)?)\b', re.IGNORECASE)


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
