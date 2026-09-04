#!/usr/bin/env python3
"""Import the CSDN posts that are missing from the uni-app blog.

The candidate list is intentionally curated from the public CSDN category pages.
Re-running the script is safe: imported records are keyed by their source URL.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import ipaddress
import json
import math
import re
import socket
from dataclasses import dataclass
from html.parser import HTMLParser
from pathlib import Path
from typing import Callable
from urllib.parse import urlparse

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


BLOG_USERNAME = "qq_34060370"
ARTICLE_URL = f"https://blog.csdn.net/{BLOG_USERNAME}/article/details/{{article_id}}"
MAX_IMAGE_BYTES = 15 * 1024 * 1024
REQUEST_TIMEOUT = 30
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
)

# These 63 entries are the result of comparing all 213 public CSDN posts with
# the 157 records already in frontend-uniapp/data/posts.ts. Series numbers were
# compared in addition to titles so renamed/combined posts are not duplicated.
CANDIDATES: list[tuple[str, str]] = [
    ("Hazel游戏引擎", "129024692"),
    ("AI", "146447191"),
    ("Git", "134211120"),
    ("数据结构与算法", "123579883"),
    ("数据结构与算法", "123621784"),
    ("数据结构与算法", "123286604"),
    ("数据结构与算法", "109338039"),
    ("数据结构与算法", "109164626"),
    ("数据结构与算法", "109163398"),
    ("数据结构与算法", "109015328"),
    ("数据结构与算法", "109015138"),
    ("数据结构与算法", "108987735"),
    ("数据结构与算法", "108957499"),
    ("数据结构与算法", "108949003"),
    ("数据结构与算法", "108928332"),
    ("数据结构与算法", "108910980"),
    ("Shader", "128875403"),
    ("Unity", "122168201"),
    ("Unity", "124243699"),
    ("Unity", "123601020"),
    ("Unity", "123307873"),
    ("微信小程序", "124802063"),
    ("微信小程序", "124800750"),
    ("微信小程序", "124626832"),
    ("微信小程序", "124619231"),
    ("微信小程序", "124597739"),
    ("课程设计", "126174714"),
    ("课程设计", "126174597"),
    ("课程设计", "126174289"),
    ("课程设计", "126172749"),
    ("课程设计", "126171383"),
    ("Web和安卓课程设计", "117930556"),
    ("Web和安卓课程设计", "123449927"),
    ("Web和安卓课程设计", "123098577"),
    ("Web和安卓课程设计", "122815526"),
    ("Web和安卓课程设计", "122479521"),
    ("Web和安卓课程设计", "115682618"),
    ("Web和安卓课程设计", "115683199"),
    ("Web和安卓课程设计", "117668719"),
    ("Web和安卓课程设计", "117931445"),
    ("Python", "124790581"),
    ("Python", "122865716"),
    ("Python", "122796822"),
    ("Python", "122672194"),
    ("Python", "122671126"),
    ("NodeJs", "124804256"),
    ("C++ Primer", "123289125"),
    ("C++ Primer", "122568862"),
    ("C++ Primer", "122566100"),
    ("C++ Primer", "122377671"),
    ("C++ Primer", "122318333"),
    ("C++ Primer", "122300081"),
    ("C++ Primer", "122258811"),
    ("C++ Primer", "122245502"),
    ("C++ Primer", "122240874"),
    ("C++ Primer", "122240724"),
    ("C++ Primer", "122164513"),
    ("C++ Primer", "122145363"),
    ("C++ Primer", "122141201"),
    ("游戏设计", "123073868"),
    ("Android", "52857578"),
    ("Android", "124383517"),
    ("Android", "52876028"),
]

TAG_MAP = {
    "Hazel游戏引擎": ["Hazel", "游戏引擎", "C++"],
    "AI": ["AI", "MCP", "Cline", "VS Code"],
    "Git": ["Git", "工具"],
    "数据结构与算法": ["数据结构", "算法"],
    "Shader": ["Shader", "OpenGL", "图形学"],
    "Unity": ["Unity", "C#"],
    "微信小程序": ["微信小程序", "Node.js"],
    "课程设计": ["课程设计"],
    "Web和安卓课程设计": ["课程设计", "Web", "Android"],
    "Python": ["Python"],
    "NodeJs": ["Node.js", "爬虫"],
    "C++ Primer": ["C++", "C++ Primer", "读书笔记"],
    "游戏设计": ["游戏设计", "读书笔记"],
    "Android": ["Android"],
}

COLLECTION_MAP = {
    "数据结构与算法": "数据结构与算法",
    "Unity": "Unity 与 C# 笔记",
    "微信小程序": "微信小程序开发",
    "课程设计": "课程设计作品",
    "Web和安卓课程设计": "课程设计作品",
    "Python": "Python 学习笔记",
    "Android": "Android 开发",
}

BLOCK_TAGS = {
    "address", "article", "aside", "blockquote", "div", "dl", "fieldset",
    "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4",
    "h5", "h6", "header", "hr", "li", "main", "nav", "ol", "p", "pre",
    "section", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "ul",
}
ALLOWED_TAGS = BLOCK_TAGS | {
    "a", "b", "br", "code", "del", "details", "em", "i", "img", "kbd",
    "mark", "s", "small", "span", "strong", "sub", "summary", "sup", "u",
}
VOID_TAGS = {"br", "hr", "img"}
DROP_WITH_CONTENT = {"button", "embed", "form", "iframe", "input", "link", "meta", "object", "script", "select", "style", "svg", "textarea"}


@dataclass
class ImportedPost:
    article_id: str
    category_name: str
    title: str
    date: str
    excerpt: str
    content_html: str
    source_url: str
    md_file: str
    read_time: int


def sanitize_filename(value: str, max_length: int = 100) -> str:
    value = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "", value)
    value = re.sub(r"\s+", " ", value).strip(" .")
    if not value:
        value = "untitled"
    if value.upper() in {"CON", "PRN", "AUX", "NUL", *(f"COM{i}" for i in range(1, 10)), *(f"LPT{i}" for i in range(1, 10))}:
        value = f"_{value}"
    return value[:max_length].rstrip(" .")


def _safe_url(value: str, allow_fragment: bool = True) -> str | None:
    value = html.unescape(value or "").strip()
    if value.startswith("//"):
        value = "https:" + value
    if allow_fragment and value.startswith("#"):
        return value
    parsed = urlparse(value)
    if parsed.scheme not in {"http", "https"} or not parsed.hostname:
        return None
    try:
        address = ipaddress.ip_address(parsed.hostname)
        if address.is_private or address.is_loopback or address.is_link_local or address.is_reserved:
            return None
    except ValueError:
        if parsed.hostname.lower() == "localhost":
            return None
    return value


class ArticleHtmlExtractor(HTMLParser):
    def __init__(self, image_mapper: Callable[[str], str]) -> None:
        super().__init__(convert_charrefs=False)
        self.image_mapper = image_mapper
        self.capturing = False
        self.finished = False
        self.div_depth = 0
        self.drop_stack: list[str] = []
        self.parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        attr_map = {key.lower(): value or "" for key, value in attrs}
        if not self.capturing:
            if tag == "div" and attr_map.get("id") == "content_views":
                self.capturing = True
                self.div_depth = 1
            return

        if tag == "div":
            self.div_depth += 1
        if self.drop_stack:
            if tag in DROP_WITH_CONTENT:
                self.drop_stack.append(tag)
            return
        if tag in DROP_WITH_CONTENT:
            self.drop_stack.append(tag)
            return
        if tag not in ALLOWED_TAGS:
            return

        clean_attrs: list[tuple[str, str]] = []
        if tag == "a":
            href = _safe_url(attr_map.get("href", ""))
            if href:
                clean_attrs.extend([("href", href), ("rel", "noopener noreferrer")])
            anchor_name = attr_map.get("name", "")
            if re.fullmatch(r"[\w.:-]{1,200}", anchor_name):
                clean_attrs.append(("name", anchor_name))
        elif tag == "img":
            source = attr_map.get("data-src") or attr_map.get("src") or ""
            safe_source = _safe_url(source, allow_fragment=False)
            if safe_source:
                clean_attrs.append(("src", self.image_mapper(safe_source)))
            for name in ("alt", "title"):
                if attr_map.get(name):
                    clean_attrs.append((name, attr_map[name][:500]))
            clean_attrs.append(("loading", "lazy"))
        elif tag == "code":
            classes = [item for item in attr_map.get("class", "").split() if re.fullmatch(r"(?:language|lang)-[\w+#.-]+", item)]
            if classes:
                clean_attrs.append(("class", " ".join(classes)))
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            element_id = attr_map.get("id", "")
            if re.fullmatch(r"[\w.:-]{1,200}", element_id):
                clean_attrs.append(("id", element_id))

        rendered_attrs = "".join(
            f' {name}="{html.escape(value, quote=True)}"' for name, value in clean_attrs
        )
        self.parts.append(f"<{tag}{rendered_attrs}>")

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if not self.capturing:
            return
        if self.drop_stack:
            if tag == self.drop_stack[-1]:
                self.drop_stack.pop()
            if tag == "div":
                self.div_depth -= 1
            return
        if tag == "div":
            self.div_depth -= 1
            if self.div_depth == 0:
                self.capturing = False
                self.finished = True
                return
        if tag in ALLOWED_TAGS and tag not in VOID_TAGS:
            self.parts.append(f"</{tag}>")
            if tag in BLOCK_TAGS:
                self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if self.capturing and not self.drop_stack:
            self.parts.append(html.escape(data, quote=False))

    def handle_entityref(self, name: str) -> None:
        if self.capturing and not self.drop_stack:
            self.parts.append(f"&{name};")

    def handle_charref(self, name: str) -> None:
        if self.capturing and not self.drop_stack:
            self.parts.append(f"&#{name};")


class PageMetadataExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.meta: dict[str, str] = {}
        self.in_title = False
        self.in_h1 = False
        self.title_parts: list[str] = []
        self.h1_parts: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {key.lower(): value or "" for key, value in attrs}
        if tag == "meta":
            key = (attr_map.get("name") or attr_map.get("property") or "").lower()
            if key and attr_map.get("content"):
                self.meta[key] = attr_map["content"].strip()
        elif tag == "title":
            self.in_title = True
        elif tag == "h1" and "title-article" in attr_map.get("class", "").split():
            self.in_h1 = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)
        if self.in_h1:
            self.h1_parts.append(data)

    @property
    def title(self) -> str:
        value = "".join(self.h1_parts).strip()
        if not value:
            value = self.meta.get("og:title", "")
        if not value:
            value = "".join(self.title_parts).split("-CSDN", 1)[0].strip()
        return re.sub(r"\s+", " ", value)


def extract_and_sanitize_article_html(page_html: str, image_mapper: Callable[[str], str]) -> str:
    parser = ArticleHtmlExtractor(image_mapper)
    parser.feed(page_html)
    parser.close()
    if not parser.finished:
        raise ValueError("article body #content_views was not found or was incomplete")
    result = "\n".join(
        line.rstrip().replace("\t", "    ")
        for line in "".join(parser.parts).strip().splitlines()
    )
    if not result:
        raise ValueError("article body is empty")
    return result + "\n"


def _plain_text(content_html: str) -> str:
    value = re.sub(r"<[^>]+>", " ", content_html)
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def _date_from_page(page_html: str, metadata: PageMetadataExtractor) -> str:
    candidates = [
        metadata.meta.get("article:published_time", ""),
        metadata.meta.get("date", ""),
    ]
    candidates.extend(re.findall(r"(?:datePublished|发布时间)[^0-9]{0,20}(\d{4}-\d{2}-\d{2})", page_html))
    candidates.extend(re.findall(r"\b(20\d{2}-\d{2}-\d{2})\b", page_html))
    for value in candidates:
        match = re.search(r"\d{4}-\d{2}-\d{2}", value or "")
        if match:
            return match.group(0)
    raise ValueError("publication date was not found")


def _safe_image_extension(content_type: str, source_url: str) -> str | None:
    content_type = content_type.split(";", 1)[0].lower().strip()
    by_type = {
        "image/png": ".png",
        "image/jpeg": ".jpg",
        "image/gif": ".gif",
        "image/webp": ".webp",
        "image/bmp": ".bmp",
    }
    if content_type in by_type:
        return by_type[content_type]
    suffix = Path(urlparse(source_url).path).suffix.lower()
    return suffix if suffix in {".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp"} else None


def _host_resolves_publicly(hostname: str) -> bool:
    try:
        addresses = {item[4][0] for item in socket.getaddrinfo(hostname, 443, type=socket.SOCK_STREAM)}
    except OSError:
        return False
    for value in addresses:
        address = ipaddress.ip_address(value)
        if address.is_private or address.is_loopback or address.is_link_local or address.is_reserved:
            return False
    return bool(addresses)


def download_image(session: requests.Session, source_url: str, output_dir: Path) -> str:
    safe_url = _safe_url(source_url, allow_fragment=False)
    if not safe_url:
        return source_url
    parsed = urlparse(safe_url)
    if not parsed.hostname or not _host_resolves_publicly(parsed.hostname):
        return source_url

    try:
        response = session.get(safe_url, timeout=REQUEST_TIMEOUT, stream=True)
        response.raise_for_status()
        extension = _safe_image_extension(response.headers.get("content-type", ""), safe_url)
        if not extension:
            return source_url
        content = bytearray()
        for chunk in response.iter_content(64 * 1024):
            content.extend(chunk)
            if len(content) > MAX_IMAGE_BYTES:
                return source_url
    except requests.RequestException:
        return source_url

    output_dir.mkdir(parents=True, exist_ok=True)
    filename = hashlib.sha256(safe_url.encode("utf-8")).hexdigest()[:16] + extension
    destination = output_dir / filename
    if not destination.exists():
        destination.write_bytes(content)
    return f"/static/images/csdn/{output_dir.name}/{filename}"


def make_session() -> requests.Session:
    retry = Retry(
        total=4,
        connect=3,
        read=3,
        status=4,
        backoff_factor=1.0,
        status_forcelist=(429, 500, 502, 503, 504, 520, 521, 522, 524),
        allowed_methods=frozenset({"GET"}),
        respect_retry_after_header=True,
        raise_on_status=False,
    )
    session = requests.Session()
    session.mount("https://", HTTPAdapter(max_retries=retry))
    session.headers.update({"User-Agent": USER_AGENT, "Referer": f"https://blog.csdn.net/{BLOG_USERNAME}"})
    return session


def decode_csdn_html(response: requests.Response) -> str:
    try:
        return response.content.decode("utf-8-sig")
    except UnicodeDecodeError:
        fallback = response.apparent_encoding or "utf-8"
        return response.content.decode(fallback, errors="replace")


def insert_post_entries(source: str, entries: list[str]) -> tuple[str, int]:
    marker = "export const posts: Post[] = [\n"
    if marker not in source:
        raise ValueError("posts array marker was not found")
    existing_urls = set(re.findall(r"sourceUrl:\s*['\"]([^'\"]+)", source))
    existing_ids = set(re.findall(r"\bid:\s*['\"]([^'\"]+)", source))
    pending: list[str] = []
    for entry in entries:
        url_match = re.search(r"sourceUrl:\s*['\"]([^'\"]+)", entry)
        id_match = re.search(r"\bid:\s*['\"]([^'\"]+)", entry)
        if url_match and url_match.group(1) in existing_urls:
            continue
        if id_match and id_match.group(1) in existing_ids:
            continue
        pending.append(entry.rstrip() + "\n")
        if url_match:
            existing_urls.add(url_match.group(1))
        if id_match:
            existing_ids.add(id_match.group(1))
    if not pending:
        return source, 0
    return source.replace(marker, marker + "".join(pending), 1), len(pending)


def replace_post_entries(source: str, entries: list[str]) -> tuple[str, int]:
    replaced = 0
    for entry in entries:
        url_match = re.search(r"sourceUrl:\s*['\"]([^'\"]+)", entry)
        if not url_match:
            continue
        source_url = re.escape(url_match.group(1))
        existing_match = re.search(rf"sourceUrl:\s*['\"]{source_url}['\"]", source)
        if not existing_match:
            continue
        start = source.rfind("\n  {\n", 0, existing_match.start())
        end = source.find("\n  },", existing_match.end())
        if start < 0 or end < 0:
            raise ValueError(f"could not locate post object for {url_match.group(1)}")
        end += len("\n  },")
        source = source[: start + 1] + entry.rstrip() + source[end:]
        replaced += 1
    return source, replaced


def _series_metadata(category_name: str, title: str) -> tuple[str | None, int | None]:
    if category_name == "Hazel游戏引擎":
        match = re.search(r"Hazel游戏引擎[（(](\d+)", title)
        return ("Hazel", int(match.group(1))) if match else ("Hazel", None)
    if category_name == "C++ Primer":
        match = re.search(r"-(\d+)\.(\d+)", title)
        return ("C++ Primer 第5版", int(match.group(1)) * 100 + int(match.group(2))) if match else ("C++ Primer 第5版", None)
    return COLLECTION_MAP.get(category_name), None


def apply_collection_metadata(source: str) -> tuple[str, int]:
    changed = 0
    for category_name, article_id in CANDIDATES:
        source_url = ARTICLE_URL.format(article_id=article_id)
        source_match = re.search(rf"sourceUrl:\s*['\"]{re.escape(source_url)}['\"]", source)
        if not source_match:
            continue
        start = source.rfind("\n  {\n", 0, source_match.start())
        end = source.find("\n  },", source_match.end())
        if start < 0 or end < 0:
            raise ValueError(f"could not locate post object for {source_url}")
        end += len("\n  },")
        block = source[start + 1 : end]
        title_match = re.search(r"title:\s*['\"]([^'\"]+)['\"]", block)
        if not title_match:
            raise ValueError(f"could not locate post title for {source_url}")
        series, series_order = _series_metadata(category_name, title_match.group(1))
        if not series:
            continue
        updated_block = re.sub(r"\n\s{4}series:\s*[^\n]+", "", block)
        updated_block = re.sub(r"\n\s{4}seriesOrder:\s*[^\n]+", "", updated_block)
        series_lines = f"\n    series: {json.dumps(series, ensure_ascii=False)},"
        if series_order is not None:
            series_lines += f"\n    seriesOrder: {series_order},"
        updated_block = updated_block.replace("\n    mdFile:", series_lines + "\n    mdFile:", 1)
        if updated_block != block:
            source = source[: start + 1] + updated_block + source[end:]
            changed += 1
    return source, changed


def _entry_for_post(post: ImportedPost) -> str:
    tags = TAG_MAP.get(post.category_name, [post.category_name])
    series, series_order = _series_metadata(post.category_name, post.title)
    fields = [
        f"    id: {json.dumps('csdn-' + post.article_id, ensure_ascii=False)},",
        f"    title: {json.dumps(post.title, ensure_ascii=False)},",
        f"    excerpt: {json.dumps(post.excerpt, ensure_ascii=False)},",
        f"    date: {json.dumps(post.date, ensure_ascii=False)},",
        f"    tags: {json.dumps(tags, ensure_ascii=False)},",
        "    author: '博主',",
        f"    readTime: {post.read_time},",
        "    category: 'tech',",
    ]
    if series:
        fields.append(f"    series: {json.dumps(series, ensure_ascii=False)},")
    if series_order is not None:
        fields.append(f"    seriesOrder: {series_order},")
    fields.extend([
        f"    mdFile: {json.dumps(post.md_file, ensure_ascii=False)},",
        f"    sourceUrl: {json.dumps(post.source_url, ensure_ascii=False)}",
    ])
    return "  {\n" + "\n".join(fields) + "\n  },"


def fetch_post(
    session: requests.Session,
    project_root: Path,
    category_name: str,
    article_id: str,
    download_images: bool,
) -> ImportedPost:
    source_url = ARTICLE_URL.format(article_id=article_id)
    response = session.get(source_url, timeout=REQUEST_TIMEOUT)
    response.raise_for_status()
    page_html = decode_csdn_html(response)

    metadata = PageMetadataExtractor()
    metadata.feed(page_html)
    metadata.close()
    if not metadata.title:
        raise ValueError(f"title was not found for {article_id}")

    image_dir = project_root / "frontend-uniapp" / "static" / "images" / "csdn" / article_id
    image_mapper = (
        (lambda url: download_image(session, url, image_dir))
        if download_images
        else (lambda url: url)
    )
    content_html = extract_and_sanitize_article_html(page_html, image_mapper)
    plain_text = _plain_text(content_html)
    description = metadata.meta.get("description", "").strip()
    excerpt = re.sub(r"\s+", " ", description or plain_text[:220]).strip()[:220]
    read_time = max(3, min(30, math.ceil(len(plain_text) / 500)))

    category_dir = sanitize_filename(category_name)
    file_name = f"{article_id}-{sanitize_filename(metadata.title)}.md"
    relative_file = f"/static/posts/CSDN/{category_dir}/{file_name}"
    destination = project_root / "frontend-uniapp" / relative_file.lstrip("/")
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(content_html, encoding="utf-8")

    return ImportedPost(
        article_id=article_id,
        category_name=category_name,
        title=metadata.title,
        date=_date_from_page(page_html, metadata),
        excerpt=excerpt,
        content_html=content_html,
        source_url=source_url,
        md_file=relative_file,
        read_time=read_time,
    )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--limit", type=int, help="Import only the first N curated candidates")
    parser.add_argument("--article-id", help="Import or refresh one curated CSDN article ID")
    parser.add_argument("--skip-images", action="store_true", help="Keep HTTPS image URLs instead of downloading them")
    parser.add_argument("--refresh-existing", action="store_true", help="Re-fetch existing curated posts without duplicating metadata")
    parser.add_argument("--organize-only", action="store_true", help="Update collection metadata without network requests")
    return parser.parse_args()


def select_candidates(article_id: str | None, limit: int | None) -> list[tuple[str, str]]:
    selected = CANDIDATES
    if article_id:
        selected = [item for item in selected if item[1] == article_id]
        if not selected:
            raise ValueError(f"article ID is not in the curated candidate list: {article_id}")
    return selected[:limit] if limit is not None else selected


def main() -> int:
    args = parse_args()
    project_root = Path(__file__).resolve().parents[1]
    posts_path = project_root / "frontend-uniapp" / "data" / "posts.ts"
    posts_source = posts_path.read_text(encoding="utf-8")
    if args.organize_only:
        updated_source, changed = apply_collection_metadata(posts_source)
        if changed:
            posts_path.write_text(updated_source, encoding="utf-8")
        print(f"Updated collection metadata for {changed} post records")
        return 0
    selected = select_candidates(args.article_id, args.limit)

    session = make_session()
    imported: list[ImportedPost] = []
    failures: list[str] = []
    for index, (category_name, article_id) in enumerate(selected, start=1):
        source_url = ARTICLE_URL.format(article_id=article_id)
        already_exists = source_url in posts_source or f"id: 'csdn-{article_id}'" in posts_source or f'id: "csdn-{article_id}"' in posts_source
        if already_exists and not args.refresh_existing:
            print(f"[{index}/{len(selected)}] skip existing {article_id}")
            continue
        try:
            post = fetch_post(session, project_root, category_name, article_id, not args.skip_images)
            imported.append(post)
            print(f"[{index}/{len(selected)}] imported {article_id} {post.title}")
        except (OSError, ValueError, requests.RequestException) as exc:
            failures.append(f"{article_id}: {exc}")
            print(f"[{index}/{len(selected)}] failed {article_id}: {exc}")

    entries = [_entry_for_post(post) for post in sorted(imported, key=lambda item: item.date, reverse=True)]
    updated_source = posts_source
    replaced = 0
    if args.refresh_existing:
        updated_source, replaced = replace_post_entries(updated_source, entries)
    updated_source, inserted = insert_post_entries(updated_source, entries)
    if inserted or replaced:
        posts_path.write_text(updated_source, encoding="utf-8")
    print(f"Inserted {inserted} post records; refreshed {replaced}; failures: {len(failures)}")
    for failure in failures:
        print(f"  - {failure}")
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
