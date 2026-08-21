def print_digest(conn, since_date, get_posts_since_fn):
    posts = get_posts_since_fn(conn, since_date)
    if not posts:
        print("No new posts since last check.")
        return

    print(f"=== PyWatch Digest (since {since_date}) ===")
    icons = {"SECURITY": "🔴", "RELEASE": "🟢", "GENERAL": "⚪"}
    for title, category, versions, cves, url in posts:
        icon = icons.get(category, "⚪")
        extra = f" — versions: {versions}" if versions else ""
        extra += f" CVEs: {cves}" if cves else ""
        print(f"{icon} {category}: {title}{extra}\n   {url}")
