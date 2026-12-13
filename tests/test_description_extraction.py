"""Minimal Phase 2 description-extraction tests (offline / mocked HTML only)."""
import json
from collections import OrderedDict
from unittest.mock import MagicMock, patch

import pytest

from run_scraper import execute_scraper_pipeline
from scholar_scraper.description_extract import (
    METHOD_CITATION_ABSTRACT,
    METHOD_DUBLIN_CORE,
    METHOD_HTML_CONTAINER,
    METHOD_JSON_LD,
    METHOD_OG,
    METHOD_PUBLISHER_SECTION,
    STATUS_SUCCESS,
    STATUS_UNAVAILABLE,
    extract_description_from_html,
)
from scholar_scraper.detail_scrape import (
    extract_description_phase,
    normalize_detail_row,
    queue_publications_for_scholar,
)
from scholar_scraper.erd_schema import (
    DETAIL_ENTITIES,
    ERD_ENTITIES,
    PUBLICATIONS_CSV_COLUMNS,
    PUBLICATIONS_DESCRIPTION_COLUMN,
)
from scholar_scraper.reporting import load_existing_csvs, load_existing_detail_csvs
from scholar_scraper.validator import validate_dataset
from tests.test_gui_integration import make_profile_for_scholar_a


HTML_JSON_LD = """
<html><head>
<script type="application/ld+json">
{"@type":"ScholarlyArticle","abstract":"JSON-LD abstract text for the paper about graphs."}
</script>
</head><body></body></html>
"""

HTML_CITATION = """
<html><head>
<meta name="citation_abstract" content="Citation abstract from publisher meta tags about methods.">
</head><body></body></html>
"""

HTML_DC = """
<html><head>
<meta name="DC.Description" content="Dublin Core description of the scholarly work content.">
</head><body></body></html>
"""

HTML_OG = """
<html><head>
<meta property="og:description" content="Open Graph article description that is long enough to keep.">
</head><body></body></html>
"""

HTML_SCHOLAR = """
<html><body>
<div id="gsc_oci_title">Sample Paper</div>
<div id="gsc_oci_descr">Scholar citation panel abstract describing the contribution clearly.</div>
</body></html>
"""

HTML_PUBLISHER = """
<html><body>
<section class="abstract">
<p>Publisher abstract section describing experimental results in detail here.</p>
</section>
</body></html>
"""

HTML_EMPTY = "<html><head><title>No abstract</title></head><body><p>Hi</p></body></html>"


def test_extraction_priority_json_ld_first():
    mixed = HTML_JSON_LD.replace("</head>", '<meta name="citation_abstract" content="meta lose"></head>')
    result = extract_description_from_html(mixed, "https://example.com/a")
    assert result.status == STATUS_SUCCESS
    assert result.method == METHOD_JSON_LD
    assert "JSON-LD abstract" in result.text


def test_extraction_fallbacks_and_unavailable():
    assert extract_description_from_html(HTML_CITATION).method == METHOD_CITATION_ABSTRACT
    assert extract_description_from_html(HTML_DC).method == METHOD_DUBLIN_CORE
    assert extract_description_from_html(HTML_OG).method == METHOD_OG
    scholar = extract_description_from_html(HTML_SCHOLAR)
    assert scholar.method == METHOD_HTML_CONTAINER
    assert "Scholar citation panel" in scholar.text
    pub = extract_description_from_html(HTML_PUBLISHER)
    assert pub.method in (METHOD_PUBLISHER_SECTION, METHOD_HTML_CONTAINER)
    empty = extract_description_from_html(HTML_EMPTY)
    assert empty.status == STATUS_UNAVAILABLE
    assert empty.text == ""


def test_phase1_still_saves_source_urls(tmp_path):
    profile = make_profile_for_scholar_a()
    result = execute_scraper_pipeline(
        url=profile.requested_url, output_dir=tmp_path,
        scrape_profile_fn=MagicMock(return_value=profile),
        skip_descriptions=True,
    )
    assert result.status in ("SUCCESS", "WARNING")
    tables = load_existing_csvs(tmp_path)
    assert tables["PUBLICATIONS"]
    assert all((r.get("source_url") or "").startswith("http") for r in tables["PUBLICATIONS"])
    # Core DOCX columns plus Phase 2 Description on the same publications.csv
    header = (tmp_path / "csv" / "publications.csv").read_text(encoding="utf-8").splitlines()[0].split(",")
    assert header == list(PUBLICATIONS_CSV_COLUMNS)
    assert PUBLICATIONS_DESCRIPTION_COLUMN in header
    assert all(PUBLICATIONS_DESCRIPTION_COLUMN in r for r in tables["PUBLICATIONS"])


def test_phase2_maps_description_to_correct_record(tmp_path):
    profile = make_profile_for_scholar_a()
    result = execute_scraper_pipeline(
        url=profile.requested_url, output_dir=tmp_path,
        scrape_profile_fn=MagicMock(return_value=profile),
        skip_descriptions=True,
    )
    assert result.exit_code == 0
    tables = load_existing_csvs(tmp_path)
    scholar = tables["SCHOLARS"][0]
    queue = queue_publications_for_scholar(tables, scholar["scholar_id"])
    assert queue
    target = queue[0]

    html_by_url = {target["source_url"]: HTML_SCHOLAR}

    class FakePage:
        def __init__(self):
            self.url = ""
            self._html = ""

        def set_default_timeout(self, _ms):
            return None

        def goto(self, url, wait_until=None, timeout=None):
            self.url = url
            self._html = html_by_url.get(url, HTML_EMPTY)
            resp = MagicMock()
            resp.status = 200
            return resp

        def content(self):
            return self._html

        def is_closed(self):
            return False

        def evaluate(self, _js):
            return "detail"

    class FakeContext:
        def __init__(self, page):
            self.pages = [page]

        def new_page(self):
            return self.pages[0]

        def close(self):
            return None

    fake_page = FakePage()
    fake_context = FakeContext(fake_page)

    events = []
    with patch("scholar_scraper.detail_scrape.sync_playwright") as sp, \
            patch("scholar_scraper.detail_scrape._launch_persistent", return_value=fake_context), \
            patch("scholar_scraper.detail_scrape._launch") as launch_mock, \
            patch("scholar_scraper.detail_scrape.setup_diagnostic_listeners"), \
            patch("scholar_scraper.detail_scrape._check_blocked"), \
            patch("scholar_scraper.detail_scrape._phase2_pause"):
        launch_mock.return_value = MagicMock(new_context=lambda **kw: fake_context, close=lambda: None)
        cm = MagicMock()
        cm.__enter__.return_value = MagicMock()
        cm.__exit__.return_value = None
        sp.return_value = cm
        summary = extract_description_phase(
            out_dir=tmp_path,
            google_id=scholar["google_scholar_id"],
            scholar_id=scholar["scholar_id"],
            researcher_name=scholar["scholar_name"],
            delay_min=0, delay_max=0,
            persistent=False,
            progress_callback=events.append,
        )

    assert summary["attempted_this_run"] >= 1
    assert summary["succeeded_this_run"] >= 1
    details = load_existing_detail_csvs(tmp_path)
    row = next(r for r in details["PUBLICATION_DETAILS"] if r["publication_id"] == target["publication_id"])
    assert "Scholar citation panel" in row["description"]
    assert row["description_extraction_status"] == STATUS_SUCCESS
    assert row["description_source_url"]
    assert row["description_extraction_method"]
    assert row["description_retrieved_at"]
    assert list(row.keys()) == list(DETAIL_ENTITIES["PUBLICATION_DETAILS"])
    # Description lands on the existing publications.csv (not a separate file)
    pub_csv = tmp_path / "csv" / "publications.csv"
    pub_header = pub_csv.read_text(encoding="utf-8").splitlines()[0].split(",")
    assert pub_header == list(PUBLICATIONS_CSV_COLUMNS)
    pubs = load_existing_csvs(tmp_path)["PUBLICATIONS"]
    pub_row = next(r for r in pubs if r["publication_id"] == target["publication_id"])
    assert "Scholar citation panel" in pub_row[PUBLICATIONS_DESCRIPTION_COLUMN]
    other_pubs = [r for r in pubs if r["publication_id"] != target["publication_id"]]
    assert all("Scholar citation panel" not in (r.get(PUBLICATIONS_DESCRIPTION_COLUMN) or "")
               for r in other_pubs)
    # JSON PUBLICATIONS mirror carries Description too
    payload = json.loads((tmp_path / "json" / "dataset.json").read_text(encoding="utf-8"))
    assert any(
        r["publication_id"] == target["publication_id"]
        and "Scholar citation panel" in (r.get(PUBLICATIONS_DESCRIPTION_COLUMN) or "")
        for r in payload.get("PUBLICATIONS", [])
    )
    assert any(r["publication_id"] == target["publication_id"] and r.get("description")
               for r in payload.get("PUBLICATION_DETAILS", []))
    # Survives reload / "restart"
    reloaded = load_existing_csvs(tmp_path)["PUBLICATIONS"]
    assert "Scholar citation panel" in next(
        r for r in reloaded if r["publication_id"] == target["publication_id"]
    )[PUBLICATIONS_DESCRIPTION_COLUMN]
    # Duplicate URL reprocessing is skipped
    with patch("scholar_scraper.detail_scrape.sync_playwright") as sp2:
        sp2.side_effect = AssertionError("browser should not reopen when all URLs are done")
        again = extract_description_phase(
            out_dir=tmp_path,
            google_id=scholar["google_scholar_id"],
            scholar_id=scholar["scholar_id"],
            delay_min=0, delay_max=0,
        )
    assert again["attempted_this_run"] == 0
    assert again["skipped"] >= 1
    # Empty extraction must not wipe a prior Description
    from scholar_scraper.detail_scrape import _apply_description_to_publications
    tables = load_existing_csvs(tmp_path)
    _apply_description_to_publications(
        tables,
        publication_id=target["publication_id"],
        source_url=target["source_url"],
        description="",
    )
    kept = next(r for r in tables["PUBLICATIONS"] if r["publication_id"] == target["publication_id"])
    assert "Scholar citation panel" in kept[PUBLICATIONS_DESCRIPTION_COLUMN]


def test_phase2_captcha_pauses_and_records(tmp_path):
    profile = make_profile_for_scholar_a()
    execute_scraper_pipeline(
        url=profile.requested_url, output_dir=tmp_path,
        scrape_profile_fn=MagicMock(return_value=profile),
        skip_descriptions=True,
    )
    tables = load_existing_csvs(tmp_path)
    scholar = tables["SCHOLARS"][0]
    queue = queue_publications_for_scholar(tables, scholar["scholar_id"])
    target = queue[0]

    class FakePage:
        url = ""

        def set_default_timeout(self, _ms):
            return None

        def goto(self, url, wait_until=None, timeout=None):
            self.url = url
            resp = MagicMock()
            resp.status = 429
            return resp

        def content(self):
            return HTML_EMPTY

        def is_closed(self):
            return False

    class FakeContext:
        def __init__(self, page):
            self.pages = [page]

        def new_page(self):
            return self.pages[0]

        def close(self):
            return None

    class FakeBrowser:
        def new_context(self, **kwargs):
            return fake_context

        def close(self):
            return None

    fake_page = FakePage()
    fake_context = FakeContext(fake_page)
    events = []

    from scholar_scraper.browser import AccessBlockedError

    with patch("scholar_scraper.detail_scrape.sync_playwright") as sp, \
            patch("scholar_scraper.detail_scrape._launch", return_value=FakeBrowser()), \
            patch("scholar_scraper.detail_scrape.setup_diagnostic_listeners"), \
            patch("scholar_scraper.detail_scrape._check_blocked",
                  side_effect=AccessBlockedError("HTTP 429", block_kind="http_429", http_status=429)), \
            patch("scholar_scraper.detail_scrape._phase2_pause"):
        cm = MagicMock()
        cm.__enter__.return_value = MagicMock()
        cm.__exit__.return_value = None
        sp.return_value = cm
        with pytest.raises(AccessBlockedError):
            extract_description_phase(
                out_dir=tmp_path,
                google_id=scholar["google_scholar_id"],
                scholar_id=scholar["scholar_id"],
                delay_min=0, delay_max=0,
                manual=False,
                progress_callback=events.append,
            )

    assert any(ev.get("phase") == "step2_blocked" for ev in events)
    checkpoint = json.loads(
        (tmp_path / "system" / "checkpoints" / f"{scholar['google_scholar_id']}.json").read_text(encoding="utf-8")
    )
    assert checkpoint["publications"][target["publication_id"]]["status"] == "BLOCKED"


def test_normalize_detail_row_appends_description_fields():
    row = normalize_detail_row({"publication_id": "1", "scholar_id": "1", "title": "T", "last_synced_at": "2026-01-01 00:00:00"})
    assert isinstance(row, OrderedDict)
    assert list(row.keys()) == list(DETAIL_ENTITIES["PUBLICATION_DETAILS"])
    assert "description_extraction_status" in row
    errors = validate_dataset(
        {
            "HEIs": [{"hei_id": "1", "hei_name": "U", "short_name": "", "city": "", "country": "Pakistan",
                      "website_url": "", "target_university": "1", "created_at": "2026-01-01 00:00:00"}],
            "SCHOLARS": [{"scholar_id": "1", "hei_id": "1", "google_scholar_id": "ABC", "scholar_name": "A",
                          "email": "", "google_scholar_profile_url": "https://scholar.google.com/citations?user=ABC",
                          "h_index": "1", "total_publications": "1", "total_citations": "0",
                          "last_synced_at": "2026-01-01 00:00:00"}],
            "PUBLICATIONS": [{"publication_id": "1", "title": "T", "publication_year": "2020", "citation_count": "0",
                              "venue": "", "authors_text": "", "digital_object_identifier": "",
                              "source_url": "https://scholar.google.com/citations?view_op=view_citation&user=ABC&citation_for_view=ABC:1",
                              "last_synced_at": "2026-01-01 00:00:00"}],
            "RESEARCH_AREAS": [],
            "Scholar Research Areas": [],
            "Authors Publications": [{"scholar_id": "1", "publication_id": "1", "author_order": "1",
                                      "source_method": "Profile", "recorded_at": "2026-01-01 00:00:00"}],
        },
        detail_tables={"PUBLICATION_DETAILS": [row], "PUBLICATION_YEARLY_CITATIONS": []},
    )
    assert errors == []
