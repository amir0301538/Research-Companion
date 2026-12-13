"""Offline HTML abstract/description extraction for Phase 2 publication URLs.

Priority (first non-empty wins):
  1. JSON-LD abstract / description
  2. citation_abstract meta
  3. Dublin Core (DC.Description / dcterms.abstract)
  4. Open Graph article/description
  5. Publisher abstract sections
  6. Common HTML abstract containers (incl. Scholar #gsc_oci_descr)

Never invents text. No paywall bypass. Pure HTML parsing — no network I/O.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass
from html import unescape
from html.parser import HTMLParser
from typing import Optional
from urllib.parse import urljoin

STATUS_SUCCESS = "SUCCESS"
STATUS_UNAVAILABLE = "UNAVAILABLE"
STATUS_PARTIAL = "PARTIAL"
STATUS_BLOCKED = "BLOCKED"
STATUS_ERROR = "ERROR"
STATUS_SKIPPED = "SKIPPED"

METHOD_JSON_LD = "json_ld"
METHOD_CITATION_ABSTRACT = "citation_abstract"
METHOD_DUBLIN_CORE = "dublin_core"
METHOD_OG = "og_description"
METHOD_PUBLISHER_SECTION = "publisher_section"
METHOD_HTML_CONTAINER = "html_container"
METHOD_NONE = "unavailable"


@dataclass
class DescriptionResult:
    text: str = ""
    method: str = METHOD_NONE
    status: str = STATUS_UNAVAILABLE
    source_url: str = ""

    def as_dict(self) -> dict:
        return {
            "description": self.text,
            "description_extraction_method": self.method,
            "description_extraction_status": self.status,
            "description_source_url": self.source_url,
        }


_TAG_RE = re.compile(r"<[^>]+>")
_WS_RE = re.compile(r"\s+")


def _clean_text(value: Optional[str]) -> str:
    if not value:
        return ""
    text = unescape(_TAG_RE.sub(" ", value))
    text = _WS_RE.sub(" ", text).strip()
    return text


def _meta_content(html: str, *, name: Optional[str] = None, prop: Optional[str] = None) -> str:
    """Return content= for the first matching meta tag (case-insensitive)."""
    if name:
        patterns = [
            rf'<meta[^>]+name=["\']{re.escape(name)}["\'][^>]+content=["\']([^"\']+)["\']',
            rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+name=["\']{re.escape(name)}["\']',
        ]
    else:
        patterns = [
            rf'<meta[^>]+property=["\']{re.escape(prop or "")}["\'][^>]+content=["\']([^"\']+)["\']',
            rf'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']{re.escape(prop or "")}["\']',
        ]
    for pattern in patterns:
        match = re.search(pattern, html, flags=re.I | re.DOTALL)
        if match:
            return _clean_text(match.group(1))
    return ""


def _json_ld_abstract(html: str) -> str:
    for match in re.finditer(
        r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
        html,
        flags=re.I | re.DOTALL,
    ):
        raw = match.group(1).strip()
        if not raw:
            continue
        try:
            data = json.loads(raw)
        except (json.JSONDecodeError, TypeError, ValueError):
            continue
        found = _walk_json_ld(data)
        if found:
            return found
    return ""


def _walk_json_ld(node) -> str:
    if isinstance(node, dict):
        for key in ("abstract", "description"):
            value = node.get(key)
            if isinstance(value, str) and _clean_text(value):
                return _clean_text(value)
            if isinstance(value, list):
                for item in value:
                    if isinstance(item, str) and _clean_text(item):
                        return _clean_text(item)
                    if isinstance(item, dict):
                        nested = item.get("@value") or item.get("text") or item.get("description")
                        if isinstance(nested, str) and _clean_text(nested):
                            return _clean_text(nested)
        for value in node.values():
            found = _walk_json_ld(value)
            if found:
                return found
    elif isinstance(node, list):
        for item in node:
            found = _walk_json_ld(item)
            if found:
                return found
    return ""


class _SectionCollector(HTMLParser):
    """Collect text from elements that look like abstract/description containers."""

    INTERESTING_IDS = {
        "gsc_oci_descr",
        "abstract",
        "Abs1",
        "abstracts",
        "article-abstract",
        "abstract-content",
        "abstractFull",
    }
    INTERESTING_CLASSES = {
        "abstract",
        "abstract-content",
        "abstract-text",
        "article-abstract",
        "abstractSection",
        "hlFld-Abstract",
        "abstract-view",
        "c-article-section__content",
        "gsh_csp",
    }
    INTERESTING_ATTRS = {
        ("itemprop", "abstract"),
        ("itemprop", "description"),
        ("data-test", "abstract"),
        ("role", "doc-abstract"),
    }

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack: list[dict] = []
        self.captures: list[tuple[int, str]] = []  # (priority, text)
        self._buf: list[str] = []
        self._capturing = False
        self._priority = 99
        self._depth = 0

    def handle_starttag(self, tag, attrs):
        attrs_l = {(k.lower(), (v or "").lower()) for k, v in attrs}
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        classes = set(attr_map.get("class", "").lower().split())
        el_id = attr_map.get("id", "").lower()
        priority = None
        if el_id in {x.lower() for x in self.INTERESTING_IDS} or el_id == "gsc_oci_descr":
            priority = 1 if el_id == "gsc_oci_descr" else 2
        elif classes & {c.lower() for c in self.INTERESTING_CLASSES}:
            priority = 3
        elif any((k, v) in self.INTERESTING_ATTRS for k, v in attrs_l):
            priority = 2
        elif tag.lower() in ("section", "div") and "abstract" in attr_map.get("class", "").lower():
            priority = 3
        self.stack.append({"tag": tag.lower(), "priority": priority})
        if priority is not None and not self._capturing:
            self._capturing = True
            self._priority = priority
            self._depth = 1
            self._buf = []
        elif self._capturing:
            self._depth += 1

    def handle_endtag(self, tag):
        if self._capturing:
            self._depth -= 1
            if self._depth <= 0:
                text = _clean_text(" ".join(self._buf))
                if text and len(text) > 40:
                    self.captures.append((self._priority, text))
                self._capturing = False
                self._buf = []
                self._priority = 99
        if self.stack:
            self.stack.pop()

    def handle_data(self, data):
        if self._capturing and data:
            self._buf.append(data)


def _section_abstract(html: str) -> tuple[str, str]:
    """Return (text, method) from publisher sections / common containers."""
    parser = _SectionCollector()
    try:
        parser.feed(html)
        parser.close()
    except Exception:
        return "", METHOD_NONE
    if not parser.captures:
        # Lightweight regex fallbacks for Scholar / common markup
        for pattern, method in (
            (r'id=["\']gsc_oci_descr["\'][^>]*>(.*?)</div>', METHOD_HTML_CONTAINER),
            (r'class=["\'][^"\']*abstract[^"\']*["\'][^>]*>(.*?)</(?:div|section|p)>', METHOD_PUBLISHER_SECTION),
        ):
            match = re.search(pattern, html, flags=re.I | re.DOTALL)
            if match:
                text = _clean_text(match.group(1))
                if len(text) > 40:
                    return text, method
        return "", METHOD_NONE
    parser.captures.sort(key=lambda item: item[0])
    text = parser.captures[0][1]
    method = METHOD_HTML_CONTAINER if parser.captures[0][0] <= 2 else METHOD_PUBLISHER_SECTION
    return text, method


def extract_description_from_html(html: str, page_url: str = "") -> DescriptionResult:
    """Extract abstract/description from HTML. Returns UNAVAILABLE when none found."""
    result = DescriptionResult(source_url=page_url or "")
    if not html or not html.strip():
        return result

    text = _json_ld_abstract(html)
    if text:
        return DescriptionResult(text=text, method=METHOD_JSON_LD, status=STATUS_SUCCESS, source_url=page_url)

    text = _meta_content(html, name="citation_abstract")
    if text:
        return DescriptionResult(text=text, method=METHOD_CITATION_ABSTRACT, status=STATUS_SUCCESS, source_url=page_url)

    for dc_name in ("DC.Description", "dc.description", "DCTERMS.abstract", "dcterms.abstract", "DC.description"):
        text = _meta_content(html, name=dc_name)
        if text:
            return DescriptionResult(text=text, method=METHOD_DUBLIN_CORE, status=STATUS_SUCCESS, source_url=page_url)

    for prop in ("og:description", "og:article:description"):
        text = _meta_content(html, prop=prop)
        if text and len(text) > 40:
            return DescriptionResult(text=text, method=METHOD_OG, status=STATUS_SUCCESS, source_url=page_url)

    text, method = _section_abstract(html)
    if text:
        return DescriptionResult(text=text, method=method, status=STATUS_SUCCESS, source_url=page_url)

    return result


def resolve_page_url(base: str, maybe_relative: str) -> str:
    if not maybe_relative:
        return base or ""
    try:
        return urljoin(base or "", maybe_relative)
    except Exception:
        return maybe_relative
