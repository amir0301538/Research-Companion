"""Offline target eligibility and recoverable HEI normalization tests."""
import json
from copy import deepcopy
from unittest.mock import Mock, patch

import pytest

from run_scraper import execute_scraper_pipeline
from scholar_scraper.frontpage_export import commit_export, load_images
from scholar_scraper.hei_normalization import normalize_heis
from scholar_scraper.id_registry import IdRegistry, hei_natural_key
from scholar_scraper.output_paths import OutputPaths
from scholar_scraper.refresh_all import refresh_all
from scholar_scraper.reporting import load_existing_csvs
from scholar_scraper.university_catalog import UNIVERSITIES, require_university, resolve_university, UniversityEligibilityError
from scholar_scraper.validator import validate_dataset
from tests.test_gui_integration import make_profile_for_scholar_a


@pytest.mark.parametrize("university", UNIVERSITIES, ids=lambda u: u.short)
def test_all_targets_and_explicit_aliases(university):
    for alias in (university.name, *university.aliases):
        result = resolve_university("Assistant Professor, Department of Physics, " + alias)
        assert result.status == "MATCHED" and result.university == university


@pytest.mark.parametrize("text,short", [
    ("  nUsT   ISLAMABAD ", "NUST"), ("National University of Science & Technology", "NUST"),
    ("National University of Sciences and Technology, Islamabad", "NUST"),
    ("School of Natural Sciences, NUST", "NUST"), ("Department of Computer Science, NUST Pakistan", "NUST"),
    ("Assistant Professor at NUST", "NUST"), ("COMSATS Lahore Campus", "COMSATS"),
    ("CIIT", "COMSATS"), ("CUI Islamabad", "COMSATS"), ("Quaid–i–Azam University", "QAU"),
    ("Professor, QAU", "QAU"), ("Department of Physics, Quaid i Azam University", "QAU"),
])
def test_normalization_and_campus(text, short):
    assert resolve_university(text).university.short == short


@pytest.mark.parametrize("text,status", [("", "MISSING"), (None, "MISSING"),
    ("Professor", "OUTSIDE_TARGET"), ("Assistant Professor, FAST National University", "OUTSIDE_TARGET"),
    ("SZABIST University Islamabad", "OUTSIDE_TARGET"), ("NUST and QAU", "AMBIGUOUS"),
    ("PULP computing CUIX UHSX", "OUTSIDE_TARGET"), ("PU", "OUTSIDE_TARGET"),
    ("University Technology Sciences Pakistan Islamabad", "OUTSIDE_TARGET")])
def test_rejections(text, status):
    assert resolve_university(text).status == status


def test_domains_support_never_override():
    assert resolve_university("NUST", "sns.nust.edu.pk").method.endswith("VERIFIED_DOMAIN")
    assert resolve_university("NUST", "asab.nust.edu.pk").status == "MATCHED"
    assert resolve_university("NUST", "qau.edu.pk").status == "CONFLICT"
    assert resolve_university("QAU and NUST", "nust.edu.pk").status == "AMBIGUOUS"
    assert resolve_university("FAST University", "nust.edu.pk").status == "OUTSIDE_TARGET"
    assert resolve_university("", "nust.edu.pk").status == "MISSING"
    assert resolve_university("NUST", "nust.edu.pk.example.org").method == "ACRONYM"


def run(root, profile, **kwargs):
    return execute_scraper_pipeline(url=profile.requested_url, output_dir=root,
                                   scrape_profile_fn=Mock(return_value=profile), **kwargs)


def files(root):
    return {str(p.relative_to(root)): p.read_bytes() for p in root.rglob("*")
            if p.is_file() and p.name != ".dataset.lock"}


def test_rejected_new_profile_and_failed_refresh_do_not_write(tmp_path):
    profile = make_profile_for_scholar_a()
    assert run(tmp_path, profile).status == "SUCCESS"
    before = files(tmp_path)
    outside = deepcopy(profile)
    outside.google_scholar_id = "OUTSIDE"
    outside.requested_url = "https://scholar.google.com/citations?user=OUTSIDE"
    outside.header["affiliation_text"] = "FAST University"
    assert run(tmp_path, outside).status == "UNIVERSITY_OUTSIDE_TARGET"
    assert files(tmp_path) == before
    profile.header["affiliation_text"] = "NUST and QAU"
    assert run(tmp_path, profile, refresh_existing=True).status == "UNIVERSITY_AMBIGUOUS"
    assert files(tmp_path) == before


def test_shared_target_ids_and_no_taxonomy_restriction(tmp_path):
    first = make_profile_for_scholar_a()
    first.header["interests"] = ["Medicine", "Poetry", "Unknown"]
    assert run(tmp_path, first).status == "SUCCESS"
    second = deepcopy(first)
    second.google_scholar_id = "SECOND"
    second.requested_url = "https://scholar.google.com/citations?user=SECOND"
    second.header["affiliation_text"] = "National University of Sciences and Technology, Islamabad"
    assert run(tmp_path, second).status == "SUCCESS"
    tables = load_existing_csvs(tmp_path)
    assert len(tables["HEIs"]) == 1
    assert len({s["hei_id"] for s in tables["SCHOLARS"]}) == 1
    assert len(tables["PUBLICATIONS"]) == 2
    assert len(tables["RESEARCH_AREAS"]) == 3
    assert validate_dataset(tables) == []


def duplicate_fixture(root):
    profile = make_profile_for_scholar_a()
    assert run(root, profile).status == "SUCCESS"
    tables = load_existing_csvs(root)
    paths = OutputPaths(root)
    registry = IdRegistry(paths.registry)
    duplicate = dict(tables["HEIs"][0], hei_name="Professor, NUST Islamabad")
    duplicate["hei_id"], _ = registry.get_or_create("HEIs", hei_natural_key(duplicate["hei_name"], "Pakistan"))
    legacy = dict(duplicate, hei_name="FAST University")
    legacy["hei_id"], _ = registry.get_or_create("HEIs", hei_natural_key(legacy["hei_name"], "Pakistan"))
    tables["HEIs"].extend([duplicate, legacy])
    tables["SCHOLARS"][0]["hei_id"] = duplicate["hei_id"]
    registry.save()
    commit_export(root, tables, load_images(root))
    return tables


def test_duplicate_merge_fk_registry_and_legacy_preservation(tmp_path):
    before = duplicate_fixture(tmp_path)
    report = normalize_heis(tmp_path)
    after = load_existing_csvs(tmp_path)
    assert len(after["HEIs"]) == 2
    assert after["SCHOLARS"][0]["hei_id"] == before["HEIs"][0]["hei_id"]
    assert after["SCHOLARS"][0]["scholar_id"] == before["SCHOLARS"][0]["scholar_id"]
    assert after["PUBLICATIONS"] == before["PUBLICATIONS"]
    assert any(h["target_university"] == "0" and "FAST" in h["hei_name"] for h in after["HEIs"])
    registry = IdRegistry(OutputPaths(tmp_path).registry)
    registry.sync_from_tables(after)
    assert any(m["action"] == "MERGED" for m in report["mapping"])
    payload = json.loads(OutputPaths(tmp_path).json_export.read_text())
    assert all(payload[k] == rows for k, rows in after.items())
    assert validate_dataset(after) == []


def test_normalization_rollback(tmp_path):
    duplicate_fixture(tmp_path)
    before = files(tmp_path)
    from scholar_scraper import dataset_ops
    replace = dataset_ops.os.replace
    calls = 0
    def fail(source, target):
        nonlocal calls
        calls += 1
        if calls == 4:
            raise PermissionError(13, "locked")
        return replace(source, target)
    with patch.object(dataset_ops.os, "replace", side_effect=fail):
        with pytest.raises(PermissionError):
            normalize_heis(tmp_path)
    assert files(tmp_path) == before


def test_refresh_updates_affiliation_and_preserves_rejected_legacy(tmp_path):
    profile = make_profile_for_scholar_a()
    assert run(tmp_path, profile).status == "SUCCESS"
    sid = load_existing_csvs(tmp_path)["SCHOLARS"][0]["scholar_id"]
    profile.header["affiliation_text"] = "Professor QAU"
    assert run(tmp_path, profile, refresh_existing=True).status == "SUCCESS"
    after = load_existing_csvs(tmp_path)
    assert after["SCHOLARS"][0]["scholar_id"] == sid
    profile.header["affiliation_text"] = "SZABIST"
    report = refresh_all(tmp_path, pipeline_runner=lambda **kw: execute_scraper_pipeline(**kw, scrape_profile_fn=Mock(return_value=profile)))
    assert report["failed"] == 1
    assert report["scholars"][0]["status"] == "UNIVERSITY_OUTSIDE_TARGET"
    assert load_existing_csvs(tmp_path) == after


def test_gate_precedes_show_more_and_gui_messages():
    import inspect
    from scholar_scraper.browser import _scrape
    source = inspect.getsource(_scrape)
    assert source.index("require_university(hdr_preview") < source.index("_expand_publications(")
    for text, status in [("", "MISSING"), ("FAST", "OUTSIDE_TARGET"), ("NUST QAU", "AMBIGUOUS")]:
        with pytest.raises(UniversityEligibilityError) as info:
            require_university({"affiliation_text": text, "scholar_name": "Test"}, "TEST")
        assert info.value.status == "UNIVERSITY_" + status
        assert "Original affiliation" in str(info.value)


@pytest.mark.parametrize("status", ["MISSING", "OUTSIDE_TARGET", "AMBIGUOUS", "CONFLICT"])
def test_gui_distinct_university_dialogs(status):
    from gui_app import ScholarScraperGUI
    from run_scraper import PipelineResult
    from scholar_scraper.university_catalog import TITLES
    gui = Mock()
    gui.run_lock.locked.return_value = False
    gui.show_dialogs = True
    result = PipelineResult(2, "UNIVERSITY_" + status, "Original affiliation: Test")
    with patch("gui_app.messagebox.showerror") as dialog:
        ScholarScraperGUI._handle_done_event(gui, result)
    assert dialog.call_args.args[:2] == (TITLES[status], result.message)
    gui.status_var.set.assert_called_with(TITLES[status])


@pytest.mark.parametrize("alias", ["Lecturer, SZABIST University, Islamabad", "NUCES-FAST, Islamabad"])
def test_legacy_duplicate_aliases_merge_without_scholar_deletion(tmp_path, alias):
    before = duplicate_fixture(tmp_path)
    tables = load_existing_csvs(tmp_path)
    paths = OutputPaths(tmp_path)
    registry = IdRegistry(paths.registry)
    base_name = "SZABIST University" if "SZABIST" in alias else "FAST University"
    base = dict(tables["HEIs"][-1], hei_name=base_name)
    if "SZABIST" in alias:
        base["hei_id"], _ = registry.get_or_create("HEIs", hei_natural_key(base_name, "Pakistan"))
        tables["HEIs"].append(base)
    duplicate = dict(base, hei_name=alias)
    duplicate["hei_id"], _ = registry.get_or_create("HEIs", hei_natural_key(alias, "Pakistan"))
    tables["HEIs"].append(duplicate)
    registry.save()
    commit_export(tmp_path, tables, load_images(tmp_path))
    report = normalize_heis(tmp_path)
    assert any(m["old_hei_name"] == alias and m["action"] == "MERGED" for m in report["mapping"])
    assert load_existing_csvs(tmp_path)["PUBLICATIONS"] == before["PUBLICATIONS"]


def test_live_dom_rejection_stops_before_expansion():
    from unittest.mock import MagicMock
    from tests.test_pagination_offline import SimulatedScholarDOM
    from scholar_scraper.browser import _scrape, ProfileData
    sim = SimulatedScholarDOM(batches=[20, 100])
    sim.page.url = "https://scholar.google.com/citations?user=vdh-mOQAAAAJ"
    evaluate = sim.page.evaluate.side_effect
    def outside(script, *args):
        value = evaluate(script, *args)
        if isinstance(value, dict) and "affiliation_text" in value:
            value["affiliation_text"] = "FAST University"
        return value
    sim.page.evaluate.side_effect = outside
    sim.page.goto.return_value.status = 200
    browser = MagicMock()
    browser.new_context.return_value.new_page.return_value = sim.page
    with patch("scholar_scraper.browser._launch", return_value=browser), patch("scholar_scraper.browser.sync_playwright"):
        with pytest.raises(UniversityEligibilityError):
            _scrape(ProfileData(requested_url=sim.page.url), sim.page.url, True, 0, 5, 100, "auto")
    sim.page.locator.return_value.click.assert_not_called()
