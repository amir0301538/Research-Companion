"""Offline completeness, conservative identity, and legacy split regression tests."""
import json
from copy import deepcopy
from unittest.mock import Mock

import pytest

from run_scraper import execute_scraper_pipeline
from scholar_scraper.browser import ProfileData
from scholar_scraper.frontpage_export import commit_export, load_images
from scholar_scraper.id_registry import IdRegistry
from scholar_scraper.output_paths import OutputPaths
from scholar_scraper.publication_identity import citation_id
from scholar_scraper.reporting import load_existing_csvs
from scholar_scraper.transform import transform
from scholar_scraper.validator import validate_dataset
from tests.test_gui_integration import make_profile_for_scholar_a


def profile29():
    profile = make_profile_for_scholar_a()
    base = profile.publications[0]
    profile.publications = [dict(base, row_index=i, title=f"Distinct paper {i}",
        source_url=f"https://scholar.google.com/citations?view_op=view_citation&citation_for_view=vdh-mOQAAAAJ:p{i}") for i in range(1, 30)]
    for a, b, title in [(9, 10, "Path planning"), (23, 24, "Skin detection")]:
        profile.publications[a].update(title=title, venue="Conference proceedings, 1-10")
        profile.publications[b].update(title=title + ".", venue="Journal 20 (1), e123")
    profile.final_row_count = 29
    return profile


def run(root, profile, **kwargs):
    return execute_scraper_pipeline(url=profile.requested_url, output_dir=root,
        scrape_profile_fn=Mock(return_value=profile), **kwargs)


def test_all_29_rows_survive_with_distinct_venues_and_punctuation(tmp_path):
    profile = profile29()
    result = run(tmp_path, profile)
    assert result.status == "SUCCESS", result.message
    assert result.publication_counts == dict(displayed_rows=29, raw_extracted=29, confirmed_duplicates=0,
        unique_current=29, unique_linked=29, unresolved=0, identity_review=0)
    tables = load_existing_csvs(tmp_path)
    assert len(tables["PUBLICATIONS"]) == len(tables["Authors Publications"]) == 29
    assert validate_dataset(tables) == []
    trace = json.loads((tmp_path / "system/publication_sources/vdh-mOQAAAAJ.json").read_text())
    assert len(trace) == 29
    assert len({d["citation_for_view"] for d in trace}) == 29
    assert "Google Scholar publication rows: 29" in result.message
    assert "Confirmed duplicates: 0" in result.message


def test_same_citation_repeat_deduplicates_even_with_tracking_parameters(tmp_path):
    profile = make_profile_for_scholar_a()
    profile.publications = [profile.publications[0], deepcopy(profile.publications[0])]
    profile.publications[1]["source_url"] += "&hl=en&cstart=20"
    result = run(tmp_path, profile)
    assert result.status == "SUCCESS"
    assert result.publication_counts["confirmed_duplicates"] == 1
    assert result.publications_processed == 1


def test_same_title_same_year_same_venue_different_source_is_preserved_with_review(tmp_path):
    profile = make_profile_for_scholar_a()
    profile.publications[1] = dict(profile.publications[0], source_url=profile.publications[1]["source_url"])
    result = run(tmp_path, profile)
    assert result.status == "WARNING"
    assert result.publications_processed == 2
    assert result.publication_counts["identity_review"] == 1


@pytest.mark.parametrize("missing", ["year", "venue", "cited_by", "authors"])
def test_missing_optional_fields_are_preserved(tmp_path, missing):
    profile = make_profile_for_scholar_a()
    profile.publications[0][missing] = ""
    result = run(tmp_path, profile)
    assert result.status == "SUCCESS", result.message
    assert len(load_existing_csvs(tmp_path)["PUBLICATIONS"]) == 2


def test_cross_scholar_sharing_requires_complete_bibliographic_agreement(tmp_path):
    first = make_profile_for_scholar_a()
    assert run(tmp_path, first).status == "SUCCESS"
    second = deepcopy(first)
    second.google_scholar_id = "SECOND"
    second.requested_url = "https://scholar.google.com/citations?user=SECOND"
    for row in second.publications:
        row["source_url"] = row["source_url"].replace("vdh-mOQAAAAJ", "SECOND")
        row["cited_by"] = "99"
    assert run(tmp_path, second).status == "SUCCESS"
    tables = load_existing_csvs(tmp_path)
    assert len(tables["PUBLICATIONS"]) == 2 and len(tables["Authors Publications"]) == 4
    assert run(tmp_path, second, refresh_existing=True).status == "SUCCESS"
    assert len(load_existing_csvs(tmp_path)["PUBLICATIONS"]) == 2


@pytest.mark.parametrize("change", ["truncated", "missing_year", "different_authors", "different_venue"])
def test_uncertain_cross_scholar_metadata_not_silently_merged(tmp_path, change):
    first = make_profile_for_scholar_a()
    assert run(tmp_path, first).status == "SUCCESS"
    other = deepcopy(first)
    other.google_scholar_id = "OTHER"
    other.requested_url = "https://scholar.google.com/citations?user=OTHER"
    other.publications = [other.publications[0]]
    other.publications[0]["source_url"] = other.publications[0]["source_url"].replace("vdh-mOQAAAAJ", "OTHER")
    if change == "truncated": other.publications[0]["authors"] = "A Scholar ..."
    if change == "missing_year": other.publications[0]["year"] = ""
    if change == "different_authors": other.publications[0]["authors"] = "Someone Else"
    if change == "different_venue": other.publications[0]["venue"] = "Conference"
    result = run(tmp_path, other)
    assert result.status in ("SUCCESS", "WARNING")
    assert len(load_existing_csvs(tmp_path)["PUBLICATIONS"]) == 3


def test_legacy_split_preserves_original_ids_and_other_scholars(tmp_path):
    full = profile29()
    old = deepcopy(full)
    old.publications = [r for i, r in enumerate(old.publications) if i not in (10, 24)]
    old.final_row_count = 27
    assert run(tmp_path, old).status == "SUCCESS"
    before = load_existing_csvs(tmp_path)
    ids_before = {citation_id(r["source_url"]): r["publication_id"] for r in before["PUBLICATIONS"]}
    result = run(tmp_path, full, refresh_existing=True)
    assert result.status == "SUCCESS", result.message
    after = load_existing_csvs(tmp_path)
    assert len(after["PUBLICATIONS"]) == 29
    assert after["SCHOLARS"][0]["scholar_id"] == before["SCHOLARS"][0]["scholar_id"]
    assert all(next(r["publication_id"] for r in after["PUBLICATIONS"] if citation_id(r["source_url"]) == c) == pid for c, pid in ids_before.items())
    assert run(tmp_path, full, refresh_existing=True).status == "SUCCESS"
    after = load_existing_csvs(tmp_path)
    assert len(after["PUBLICATIONS"]) == 29
    registry = IdRegistry(OutputPaths(tmp_path).registry)
    registry.sync_from_tables(after)
    payload = json.loads(OutputPaths(tmp_path).json_export.read_text())
    assert all(payload[k] == rows for k, rows in after.items())


def test_required_missing_title_preserves_raw_failure_report(tmp_path):
    profile = make_profile_for_scholar_a()
    profile.publications[0]["title"] = ""
    result = run(tmp_path, profile)
    assert result.status == "VALIDATION_ERROR"
    assert not OutputPaths(tmp_path).csv("scholars.csv").exists()
    report = json.loads((tmp_path / "reports/rejected_publications_vdh-mOQAAAAJ.json").read_text())
    assert len(report["publications_raw"]) == 2 and report["errors"]


def test_incomplete_pagination_and_dom_mismatch_preserve_existing(tmp_path):
    profile = make_profile_for_scholar_a()
    assert run(tmp_path, profile).status == "SUCCESS"
    before = load_existing_csvs(tmp_path)
    profile.listing_complete = False
    assert run(tmp_path, profile, refresh_existing=True).status == "ERROR"
    profile.listing_complete = True
    profile.final_row_count = 3
    assert run(tmp_path, profile, refresh_existing=True).status == "ERROR"
    assert load_existing_csvs(tmp_path) == before


def test_offline_repair_backup_audit_and_unrelated_scholar_preservation(tmp_path):
    from scholar_scraper.publication_audit import repair_from_snapshot
    full = profile29()
    old = deepcopy(full)
    old.publications = [r for i, r in enumerate(old.publications) if i not in (10, 24)]
    old.final_row_count = 27
    assert run(tmp_path, old).status == "SUCCESS"
    unrelated = make_profile_for_scholar_a()
    unrelated.google_scholar_id = "UNRELATED"
    unrelated.requested_url = "https://scholar.google.com/citations?user=UNRELATED"
    for row in unrelated.publications:
        row["source_url"] = row["source_url"].replace("vdh-mOQAAAAJ", "UNRELATED")
    assert run(tmp_path, unrelated).status == "SUCCESS"
    before = load_existing_csvs(tmp_path)
    source = OutputPaths(tmp_path).profile_snapshot(full.google_scholar_id)
    snapshot = json.loads(source.read_text())
    snapshot.update(publications_raw=full.publications, final_row_count=29)
    source.write_text(json.dumps(snapshot), encoding="utf-8")
    report = repair_from_snapshot(tmp_path, full.google_scholar_id)
    after = load_existing_csvs(tmp_path)
    assert report["correction_counts"]["unique_linked"] == 29
    assert report["after"]["scholars"][0]["missing_records"] == []
    assert report["backup"]
    assert next(s for s in before["SCHOLARS"] if s["google_scholar_id"] == "UNRELATED") == next(s for s in after["SCHOLARS"] if s["google_scholar_id"] == "UNRELATED")
    owned = {s["scholar_id"] for s in before["SCHOLARS"] if s["google_scholar_id"] == "UNRELATED"}
    assert [a for a in before["Authors Publications"] if a["scholar_id"] in owned] == [a for a in after["Authors Publications"] if a["scholar_id"] in owned]


def test_doi_evidence_and_missing_citation_count_zero():
    from scholar_scraper.publication_identity import same_work
    assert same_work({"doi": "10.1234/abc"}, {"digital_object_identifier": "https://doi.org/10.1234/abc"})
    assert not same_work({"doi": "10.1234/abc"}, {"doi": "10.1234/def"})
    profile = make_profile_for_scholar_a()
    profile.publications[0]["cited_by"] = "0"
    transformed = transform(profile, "2026-12-02 10:00:00")
    assert transformed.tables["PUBLICATIONS"][0]["citation_count"] == "0"


def test_gui_warning_status_and_raw_count_message():
    from gui_app import ScholarScraperGUI
    from run_scraper import PipelineResult
    from unittest.mock import patch
    gui = Mock()
    gui.run_lock.locked.return_value = False
    gui.show_dialogs = True
    result = PipelineResult(0, "WARNING", "Raw publications extracted: 29; review required")
    with patch("gui_app.messagebox.showwarning") as dialog:
        ScholarScraperGUI._handle_done_event(gui, result)
    gui.status_var.set.assert_called_with("Completed With Warnings")
    gui._notify.assert_called_once_with("warning", "Scraping Completed With Warnings", result.message)
    dialog.assert_not_called()  # Rendering is now deferred; real Tk ordering is tested separately.


def test_refresh_all_uses_source_identity_for_previously_missing_rows(tmp_path):
    from scholar_scraper.refresh_all import refresh_all
    full = profile29()
    old = deepcopy(full)
    old.publications = [r for i, r in enumerate(old.publications) if i not in (10, 24)]
    old.final_row_count = 27
    assert run(tmp_path, old).status == "SUCCESS"
    result = refresh_all(tmp_path, pipeline_runner=lambda **kw: execute_scraper_pipeline(**kw, scrape_profile_fn=Mock(return_value=full)))
    assert result["successfully_refreshed"] == 1 and result["new_publications"] == 2
    assert len(load_existing_csvs(tmp_path)["Authors Publications"]) == 29


def test_missing_source_and_optional_fields_repeat_stably_without_false_sharing(tmp_path):
    profile = make_profile_for_scholar_a()
    profile.publications = [dict(profile.publications[0], source_url="", year="", authors="", venue="")]
    first = run(tmp_path, profile)
    assert first.status == "WARNING"
    before = load_existing_csvs(tmp_path)
    assert run(tmp_path, profile, refresh_existing=True).status == "WARNING"
    after = load_existing_csvs(tmp_path)
    assert [p["publication_id"] for p in after["PUBLICATIONS"]] == [p["publication_id"] for p in before["PUBLICATIONS"]]
