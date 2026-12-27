"""Check museum entries and relative links, with just the Python standard library."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://example.org/museum/"
catalog = (ROOT / "projects.js").read_text(encoding="utf-8")
entries = json.loads(catalog.split("const projects = ", 1)[1].strip().rstrip(";"))
files = {f.relative_to(ROOT).as_posix() for f in ROOT.rglob("*") if f.is_file()}
errors = []


def resolve(source, path):
    url = urljoin(urljoin(BASE, source), path)
    name = unquote(urlsplit(url).path[len(urlsplit(BASE).path):])
    if not url.startswith(BASE) or name not in files:
        errors.append(f"{source} → {path} is missing or leaves the museum")
        return None
    return name


class Page(HTMLParser):
    def __init__(self, name):
        super().__init__()
        self.name = name
        self.back = False
        self.feed((ROOT / name).read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        link = attrs.get("href" if tag in ("link", "a") else "src")
        if not link or link.startswith("#") or urlsplit(link).scheme:
            return
        target = resolve(self.name, link)
        if tag == "a" and target == "index.html" and "archive-link" in attrs.get("class", "").split():
            self.back = True


ids = set()
for page in ["index.html", "compare.html", "component-viewer.html"]:
    Page(page)
for item in entries:
    key = item["id"]
    if key in ids or not re.fullmatch("[a-z0-9-]+", key) or not item["title"].strip():
        errors.append(f"Check the ID and title of {key}")
    if not isinstance(item.get("subtitle"), str) or not item["subtitle"].strip():
        errors.append(f"Add a short subtitle for {key} in projects.js")
    ids.add(key)
    for field in ["thumbnail", "preview"]:
        if field == "preview" and not item.get(field):
            continue
        image = resolve("projects.js", item[field])
        if image and image.endswith(".svg"):
            svg = ElementTree.parse(ROOT / image).getroot()
            if not svg.tag.endswith("}svg") or "viewBox" not in svg.attrib:
                errors.append(f"Missing SVG viewport in {image}")
            for node in svg.iter():
                if node.tag.split("}")[-1] in ("script", "iframe") or any(a.startswith("on") for a in node.attrib):
                    errors.append(f"Unexpected active content in {image}")
                    break
    if urlsplit(item["url"]).scheme in ("http", "https"):
        continue
    project = resolve("projects.js", item["url"])
    if project and not Page(project).back:
        errors.append(f"Missing return link in {project}")

for sheet in (ROOT / "assets/css").glob("*.css"):
    for url in re.findall(r'url\((.*?)\)', sheet.read_text(encoding="utf-8")):
        if not urlsplit(url.strip("\"'")).scheme:
            resolve(sheet.relative_to(ROOT).as_posix(), url.strip("\"'"))
if errors:
    raise SystemExit("\n".join(errors))
print(f"Checked {len(entries)} catalog entries, subtitles, local links, return paths, and SVG assets.")
