"""Single-stage Google Scholar profile scraper. Core CSVs are canonical storage."""
import argparse
import csv
import json
import logging
import os
import sys
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Callable, Optional

from scholar_scraper.browser import (
    AccessBlockedError,
    InvalidProfileUrlError, ManualVerificationCancelled,
    ManualVerificationUnsuccessful, NetworkConnectionError, ProfileData,
    ScraperError,
    parse_google_scholar_id, scrape_profile,
)
from scholar_scraper.dataset_ops import dataset_lock, recover_deletion
from scholar_scraper.detail_scrape import extract_description_phase
from scholar_scraper.docx_schema import validate_against_docx
from scholar_scraper.frontpage_export import commit_export, csv_bytes, image_record, load_images
from scholar_scraper.id_registry import IdRegistry, RegistryError
from scholar_scraper.output_migration import migrate_output
from scholar_scraper.output_paths import OutputPaths
from scholar_scraper.refresh_merge import filter_ambiguous, merge_refresh
from scholar_scraper.university_catalog import require_university, UniversityEligibilityError, UniversityMatch, resolve_university
from scholar_scraper.reporting import (
    CsvPermissionError, assess, build_quality_report, build_report,
    load_existing_csvs, verify_csv_files_writable,
)
from scholar_scraper.transform import transform
from scholar_scraper.validator import DatasetValidationError, validate_dataset

HERE = Path(__file__).resolve().parent
DEFAULT_DOCX = HERE / "Research_Companion_ERD_Listing_Exact_Names_V2.docx"


@dataclass
class PipelineResult:
    exit_code: int
    status: str = "IDLE"
    message: str = ""
    google_scholar_id: str = ""
    researcher_name: str = ""
    publications_found: int = 0
    publications_processed: int = 0
    stopped_by_block: bool = False
    block_reason: Optional[str] = None
    output_dir: Optional[Path] = None
    profile_data: Optional[ProfileData] = None
    transformed: object = None
    image_status: str = ""
    export_format: str = "CSV"
    show_more_clicks: int = 0
    changes: dict = field(default_factory=dict)
    review: list = field(default_factory=list)
    publication_counts: dict = field(default_factory=dict)
    detail_summary: dict = field(default_factory=dict)


def _run_phase2_descriptions(
    out_dir: Path,
    google_id: str,
    scholar_id: str,
    researcher_name: str,
    *,
    headed: bool,
    timeout_s: float,
    browser_channel: str,
    persistent: bool,
    user_data_dir: Optional[Path],
    manual: bool,
    manual_wait_s: float,
    emit,
    manual_cancel_event=None,
    preview_callback=None,
    preview_interval_s: float = 1.0,
    description_delay_min: float = 1.0,
    description_delay_max: float = 4.0,
    skip_descriptions: bool = False,
) -> dict:
    """Phase 2 after Phase 1 storage — open saved publication URLs only."""
    if skip_descriptions:
        emit(dict(
            phase="step2_skipped",
            status="Publication description extraction skipped",
            message="Phase 2 description extraction was skipped by configuration.",
            google_scholar_id=google_id,
            researcher_name=researcher_name,
        ))
        return {}
    return extract_description_phase(
        out_dir=out_dir,
        google_id=google_id,
        scholar_id=scholar_id,
        researcher_name=researcher_name,
        headed=headed,
        delay_min=description_delay_min,
        delay_max=description_delay_max,
        timeout_s=timeout_s,
        browser_channel=browser_channel,
        persistent=persistent,
        user_data_dir=user_data_dir,
        manual=manual,
        manual_wait_s=manual_wait_s,
        progress_callback=emit,
        manual_cancel_event=manual_cancel_event,
        preview_callback=preview_callback,
        preview_interval_s=preview_interval_s,
    )


def _snapshot(path):
    raw = json.loads(Path(path).read_text(encoding="utf-8"))
    data = ProfileData(requested_url=raw["requested_url"])
    data.google_scholar_id = raw.get("google_scholar_id")
    data.loaded_url = raw.get("loaded_url")
    data.http_status = raw.get("http_status")
    data.header = raw.get("header") or {}
    data.metrics = raw.get("metrics_table") or raw.get("metrics") or {}
    data.publications = raw.get("publications_raw") or raw.get("publications") or []
    data.listing_complete = bool(raw.get("listing_complete"))
    data.show_more_clicks = int(raw.get("show_more_clicks") or 0)
    data.initial_row_count = int(raw.get("initial_row_count") or 0)
    data.pagination_steps = raw.get("pagination_steps") or []
    data.final_row_count = raw.get("final_row_count")
    data.profile_image_url = data.header.get("profile_image_url")
    return data


def _execute_scraper_pipeline(
    url: Optional[str] = None, output_dir: Path = HERE / "output",
    registry_path: Optional[Path] = None, docx_path: Path = DEFAULT_DOCX,
    from_snapshot: Optional[Path] = None, headed: bool = False,
    delay: float = 3.0, timeout_s: float = 45.0, max_show_more: int = 100,
    browser_channel: str = "auto", persistent: bool = False,
    user_data_dir: Optional[Path] = None,
    manual: bool = False, manual_wait_s: float = 600.0,
    export_format: str = "CSV",
    refresh_existing: bool = False,
    progress_callback: Optional[Callable[[dict], None]] = None,
    scrape_profile_fn=None, manual_cancel_event=None,
    preview_callback=None, preview_interval_s: float = 1.0,
    description_delay_min: float = 1.0,
    description_delay_max: float = 4.0,
    skip_descriptions: bool = False,
) -> PipelineResult:
    out_dir = Path(output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    paths = OutputPaths(out_dir)
    fmt = export_format.upper()
    if fmt not in ("CSV", "JSON"):
        return PipelineResult(2, "INVALID_FORMAT", "Export format must be CSV or JSON.", output_dir=out_dir)
    emit = progress_callback or (lambda event: None)
    schema_check = validate_against_docx(str(docx_path))
    if not schema_check[0]:
        return PipelineResult(3, "SCHEMA_ERROR", "Core CSV headers do not match the ERD document.", output_dir=out_dir)
    stamp = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S")
    try:
        verify_csv_files_writable(out_dir)
        registry = IdRegistry(Path(registry_path) if registry_path else paths.registry)
        existing = load_existing_csvs(out_dir)
        existing_errors = validate_dataset(existing)
        if existing_errors:
            raise DatasetValidationError(existing_errors)
        registry.sync_from_tables(existing, default_timestamp=stamp)
        previous_images = load_images(out_dir)
        known_image_ids = {row["scholar_id"] for row in previous_images}
        backfill_image_extra = {}
        for stored_scholar in existing["SCHOLARS"]:
            if stored_scholar["scholar_id"] not in known_image_ids:
                default_image, image_extra = image_record(
                    out_dir, stored_scholar, ProfileData(requested_url=""), previous_images, stamp)
                previous_images.append(default_image)
                backfill_image_extra.update(image_extra)
        request_url = _snapshot(from_snapshot).requested_url if from_snapshot else (url or "").strip()
        google_id = parse_google_scholar_id(request_url)
        old = next((r for r in existing["SCHOLARS"] if r["google_scholar_id"] == google_id), None)
        if refresh_existing and not old:
            raise ValueError(f"Scholar {google_id} is not stored; refresh cannot create a new scholar.")
        if old and not refresh_existing:
            if fmt == "JSON" or not paths.json_export.exists() or not paths.image_metadata.exists():
                commit_export(out_dir, existing, previous_images, backfill_image_extra or None)
            msg = f"Scholar Already Stored — Profile front-page data already exists. Scholar: {old['scholar_name']}; Google Scholar ID: {google_id}."
            if fmt == "JSON":
                msg += f" JSON export synchronized at {paths.json_export}."
            emit(dict(phase="already_stored", status="Scholar Already Stored", message=msg,
                      researcher_name=old["scholar_name"], google_scholar_id=google_id, progress_pct=100))
            # Resume/complete Phase 2 for any pending saved publication URLs without re-scraping Scholar.
            detail_summary = _run_phase2_descriptions(
                out_dir, google_id, old["scholar_id"], old["scholar_name"],
                headed=headed, timeout_s=timeout_s, browser_channel=browser_channel,
                persistent=persistent, user_data_dir=Path(user_data_dir) if user_data_dir else None,
                manual=manual, manual_wait_s=manual_wait_s, emit=emit,
                manual_cancel_event=manual_cancel_event, preview_callback=preview_callback,
                preview_interval_s=preview_interval_s,
                description_delay_min=description_delay_min,
                description_delay_max=description_delay_max,
                # Injected scrapers/snapshots are offline test hooks — skip live Phase 2 there.
                skip_descriptions=skip_descriptions or scrape_profile_fn is not None or bool(from_snapshot),
            )
            if detail_summary:
                msg += (
                    f" Phase 2 descriptions — attempted: {detail_summary.get('attempted_this_run', 0)}; "
                    f"succeeded: {detail_summary.get('succeeded_this_run', detail_summary.get('succeeded_total', 0))}; "
                    f"unavailable: {detail_summary.get('unavailable', 0)}; "
                    f"skipped: {detail_summary.get('skipped', 0)}; "
                    f"failed: {detail_summary.get('failed_this_run', 0)}."
                )
            return PipelineResult(0, "ALREADY_STORED", msg, google_id, old["scholar_name"],
                                  output_dir=out_dir, export_format=fmt, detail_summary=detail_summary or {})
        emit(dict(phase="step1_opening", status="Opening scholar profile", google_scholar_id=google_id, progress_pct=5))
        if from_snapshot:
            data = _snapshot(from_snapshot)
        else:
            scraper = scrape_profile_fn or scrape_profile
            kwargs = dict(headless=not (headed or manual), delay=delay, timeout_s=timeout_s,
                          max_show_more=max_show_more, channel=browser_channel, persistent=persistent,
                          user_data_dir=Path(user_data_dir) if persistent and user_data_dir else None,
                          manual=manual, manual_wait_s=manual_wait_s,
                          manual_cancel_event=manual_cancel_event,
                          progress_callback=lambda event: emit({**event, "progress_pct": 30}))
            if preview_callback is not None:
                kwargs.update(preview_callback=preview_callback, preview_interval_s=preview_interval_s)
            data = scraper(request_url, **kwargs)
        if data.google_scholar_id != google_id:
            raise ScraperError(
                "Loaded profile Google Scholar ID does not match the requested scholar. "
                f"Requested: {google_id!r}; returned profile ID: {data.google_scholar_id!r}. "
                "Stopped before dataset writes. Check the active application and data source."
            )
        university_match = require_university(data.header, google_id)
        if refresh_existing:
            stored_hei = next((h for h in existing["HEIs"] if h["hei_id"] == old["hei_id"]), None)
            previous_match = resolve_university(stored_hei["hei_name"]) if stored_hei else None
            if not previous_match or previous_match.status != "MATCHED" or previous_match.university != university_match.university:
                changed = UniversityMatch("AFFILIATION_CHANGED", university_match.raw,
                    (stored_hei["hei_name"] if stored_hei else "No stored institution", university_match.university.name))
                raise UniversityEligibilityError(changed, data.header, google_id)
        if not data.listing_complete:
            raise ScraperError("Publication listing was not fully loaded; export was stopped.")
        if data.final_row_count is not None and data.final_row_count != len(data.publications):
            raise ScraperError("Final DOM row count differs from raw extraction count; export was stopped.")
        review = []
        transform_data = data
        if refresh_existing:
            transform_data, review = filter_ambiguous(data, existing, old["scholar_id"])
        transformed = transform(transform_data, stamp, registry=registry, existing_tables=existing,
                                clean_target_scholars=not refresh_existing)
        if transformed.validation_errors:
            raise DatasetValidationError(transformed.validation_errors)
        changes = {}
        if refresh_existing:
            changes = merge_refresh(existing, transformed, transform_data, old["scholar_id"], stamp)
            changed_scholar = next(r for r in transformed.tables["SCHOLARS"]
                                   if r["google_scholar_id"] == google_id)
            changes["manual_review"] = review + [
                {"publication_id": pid, "reason": "Absent from one fully loaded profile; link retained."}
                for pid in changes["publications_missing_from_profile"]]
        identity_reviews = [d for d in transformed.stats.get("publication_decisions", []) if d.get("review_required")]
        changes.setdefault("manual_review", []).extend(identity_reviews)
        scholar = next(r for r in transformed.tables["SCHOLARS"] if r["google_scholar_id"] == google_id)
        emit(dict(phase="university_matched", status="University Matched Successfully",
                  canonical_university=university_match.university.name,
                  message=f"Selected 11 Target Universities — Scholar: {scholar['scholar_name']}; Original affiliation: {university_match.raw}; Canonical university: {university_match.university.name}; Short name: {university_match.university.short}; Keyword: {university_match.keyword}; Internal hei_id: {scholar['hei_id']}; Method: {university_match.method}"))
        new_image, image_extra = image_record(out_dir, scholar, data, previous_images, stamp)
        if refresh_existing:
            old_image = next((r for r in previous_images if r["scholar_id"] == scholar["scholar_id"]), None)
            changes["profile_image_updated"] = bool(
                image_extra and (not old_image or
                not (out_dir / old_image["local_profile_image_path"]).is_file() or
                (out_dir / old_image["local_profile_image_path"]).read_bytes() != next(iter(image_extra.values()))))
        images = [r for r in previous_images if r["scholar_id"] != scholar["scholar_id"]] + [new_image]
        # Historical detail CSVs/checkpoints are left in place; no detail requests occur.
        registry_payload = json.dumps({"version": 1, "entities": registry._data},
                                      ensure_ascii=False, indent=2, sort_keys=True).encode("utf-8")
        raw_profile = {
            "requested_url": data.requested_url, "loaded_url": data.loaded_url,
            "http_status": data.http_status, "google_scholar_id": google_id,
            "header": data.header, "metrics_table": data.metrics,
            "listing_complete": data.listing_complete, "show_more_clicks": data.show_more_clicks,
            "initial_row_count": data.initial_row_count, "publications_raw": data.publications,
            "pagination_steps": data.pagination_steps, "final_row_count": data.final_row_count,
        }
        linkage_columns = ("entity", "csv_row_number", "google_scholar_id", "source_key", "label")
        linkage_path = paths.linkage
        previous_linkage = []
        if linkage_path.exists():
            with linkage_path.open(encoding="utf-8", newline="") as stream:
                reader = csv.DictReader(stream)
                if tuple(reader.fieldnames or ()) != linkage_columns:
                    raise ValueError("Existing record_linkage.csv has an unexpected header.")
                previous_linkage = [row for row in reader if row.get("google_scholar_id") != google_id]
        extra = {"system/id_registry.json": registry_payload, **backfill_image_extra, **image_extra,
                 f"system/publication_sources/{google_id}.json": json.dumps(
                     transformed.stats.get("publication_decisions", []) + [dict(status="UNRESOLVED", **r) for r in review],
                     ensure_ascii=False, indent=2).encode("utf-8"),
                 paths.relative(paths.profile_snapshot(google_id)):
                     json.dumps(raw_profile, ensure_ascii=False, indent=2).encode("utf-8"),
                 paths.relative(paths.linkage):
                     csv_bytes(linkage_columns, previous_linkage + transformed.linkage)}
        emit(dict(phase="exporting", status=f"Exporting {fmt}", researcher_name=scholar["scholar_name"],
                  publications_found=len(data.publications), show_more_clicks=data.show_more_clicks,
                  image_status=new_image["image_status"], progress_pct=85))
        commit_export(out_dir, transformed.tables, images, extra)
        report_info = {"timestamp_display": stamp, "browser_mode": data.browser_used or "snapshot", "errors": []}
        paths.reports_dir.mkdir(parents=True, exist_ok=True)
        paths.report("extraction_quality_report.txt").write_text(
            build_quality_report(data, transformed, schema_check, report_info), encoding="utf-8")
        paths.report("extraction_report.txt").write_text(
            build_report(data, transformed, assess(data, transformed), schema_check, report_info), encoding="utf-8")
        count = sum(r["scholar_id"] == scholar["scholar_id"] for r in transformed.tables["Authors Publications"])
        decisions = transformed.stats.get("publication_decisions", [])
        publication_counts = dict(displayed_rows=data.final_row_count if data.final_row_count is not None else len(data.publications),
            raw_extracted=len(data.publications), confirmed_duplicates=transformed.stats.get("duplicates", 0),
            unique_current=len({d["publication_id"] for d in decisions}), unique_linked=count,
            unresolved=len(review) + transformed.stats.get("missing_title", 0),
            identity_review=sum(bool(d.get("review_required")) for d in decisions))
        warning = bool(publication_counts["unresolved"] or publication_counts["identity_review"] or publication_counts["displayed_rows"] != publication_counts["raw_extracted"])
        location = paths.json_export if fmt == "JSON" else paths.csv("scholars.csv")
        msg = (f"{'Scraping Completed With Warnings' if warning else 'Scraping Completed Successfully'}\n"
               f"Scholar: {scholar['scholar_name']}\nGoogle Scholar publication rows: {publication_counts['displayed_rows']}\n"
               f"Raw publications extracted: {publication_counts['raw_extracted']}\nConfirmed duplicates: {publication_counts['confirmed_duplicates']}\n"
               f"Unique publications on this profile: {publication_counts['unique_current']}\n"
               f"Unique publications linked: {count}\nUnresolved or skipped records: {publication_counts['unresolved']}\n"
               f"Preserved identities requiring review: {publication_counts['identity_review']}\n"
               f"Image: {new_image['image_status']}. Export: {location}")
        emit(dict(phase="completed", status="Completed With Warnings" if warning else "Completed", message=msg,
                  publication_counts=publication_counts, output_location=str(location), researcher_name=scholar["scholar_name"],
                  google_scholar_id=google_id, publications_found=count, publications_processed=count,
                  show_more_clicks=data.show_more_clicks, image_status=new_image["image_status"],
                  export_format=fmt, progress_pct=0 if warning else 95))
        # Phase 1 browser is already closed by scrape_profile; Phase 2 opens saved publication URLs only.
        detail_summary = _run_phase2_descriptions(
            out_dir, google_id, scholar["scholar_id"], scholar["scholar_name"],
            headed=headed, timeout_s=timeout_s, browser_channel=browser_channel,
            persistent=persistent, user_data_dir=Path(user_data_dir) if user_data_dir else None,
            manual=manual, manual_wait_s=manual_wait_s, emit=emit,
            manual_cancel_event=manual_cancel_event, preview_callback=preview_callback,
            preview_interval_s=preview_interval_s,
            description_delay_min=description_delay_min,
            description_delay_max=description_delay_max,
            # Injected scrapers/snapshots are offline test hooks — skip live Phase 2 there.
            skip_descriptions=skip_descriptions or scrape_profile_fn is not None or bool(from_snapshot),
        )
        if detail_summary:
            msg += (
                f"\nPhase 2 descriptions — attempted: {detail_summary.get('attempted_this_run', 0)}; "
                f"succeeded: {detail_summary.get('succeeded_this_run', 0)}; "
                f"unavailable: {detail_summary.get('unavailable', 0)}; "
                f"skipped: {detail_summary.get('skipped', 0)}; "
                f"failed: {detail_summary.get('failed_this_run', 0)}."
            )
            emit(dict(phase="completed", status="Completed With Warnings" if warning else "Completed",
                      message=msg, publication_counts=publication_counts, output_location=str(location),
                      researcher_name=scholar["scholar_name"], google_scholar_id=google_id,
                      publications_found=count, publications_processed=count,
                      show_more_clicks=data.show_more_clicks, image_status=new_image["image_status"],
                      export_format=fmt, progress_pct=0 if warning else 100, detail_summary=detail_summary))
        return PipelineResult(0, "WARNING" if warning else "SUCCESS", msg, google_id, scholar["scholar_name"], count, count,
                              output_dir=out_dir, profile_data=data, transformed=transformed,
                              image_status=new_image["image_status"], export_format=fmt,
                              show_more_clicks=data.show_more_clicks, changes=changes, review=review + identity_reviews,
                              publication_counts=publication_counts, detail_summary=detail_summary or {})
    except Exception as error:
        text = str(error)
        if isinstance(error, DatasetValidationError) and "data" in locals():
            # Preserve every source row when a required field prevents export.
            from scholar_scraper.dataset_ops import _commit_files
            _commit_files(out_dir, {f"reports/rejected_publications_{google_id}.json": json.dumps(
                {"errors": error.errors, "publications_raw": data.publications}, ensure_ascii=False, indent=2).encode("utf-8")})
        if isinstance(error, UniversityEligibilityError):
            status = error.status
        elif isinstance(error, ManualVerificationCancelled):
            status = "MANUAL_CANCELLED"
        elif isinstance(error, ManualVerificationUnsuccessful):
            status = "MANUAL_UNSUCCESSFUL"
        elif isinstance(error, AccessBlockedError):
            status = "BLOCKED"
        elif isinstance(error, NetworkConnectionError):
            status = "NETWORK_ERROR"
        elif isinstance(error, (PermissionError, CsvPermissionError)):
            status = "PERMISSION_ERROR"
        elif isinstance(error, DatasetValidationError):
            status = "VALIDATION_ERROR"
        elif isinstance(error, InvalidProfileUrlError):
            status = "INVALID_URL"
        else:
            status = "ERROR"
        emit(dict(phase="blocked" if status == "BLOCKED" else "error", status=status,
                  message=text, stopped_by_block=status == "BLOCKED", progress_pct=0))
        return PipelineResult(7 if status == "MANUAL_CANCELLED" else 2, status, text,
                              google_scholar_id=locals().get("google_id", ""),
                              stopped_by_block=status == "BLOCKED",
                              block_reason=text if status == "BLOCKED" else None,
                              output_dir=out_dir, export_format=fmt)


def execute_scraper_pipeline(*args, **kwargs):
    out_dir = Path(kwargs.get("output_dir", args[1] if len(args) > 1 else HERE / "output"))
    try:
        migrate_output(out_dir)
        with dataset_lock(out_dir):
            recover_deletion(out_dir)
            return _execute_scraper_pipeline(*args, **kwargs)
    except RuntimeError as error:
        if "Dataset is busy" not in str(error):
            raise
        return PipelineResult(6, "BUSY", str(error), output_dir=out_dir)


def parse_args():
    parser = argparse.ArgumentParser(description="Scrape a Google Scholar profile front page.")
    parser.add_argument("--url", default=os.environ.get("SCHOLAR_URL"))
    parser.add_argument("--output", default=str(HERE / "output"))
    parser.add_argument("--registry")
    parser.add_argument("--docx", default=str(DEFAULT_DOCX))
    parser.add_argument("--from-snapshot")
    parser.add_argument("--export-format", choices=("csv", "json"), default="csv")
    parser.add_argument("--headed", action="store_true")
    parser.add_argument("--delay", type=float, default=3.0)
    parser.add_argument("--timeout", type=float, default=45.0)
    parser.add_argument("--max-show-more", type=int, default=100)
    parser.add_argument("--browser-channel", choices=("auto", "chrome", "msedge", "chromium"), default="auto")
    parser.add_argument("--persistent", action="store_true")
    parser.add_argument("--user-data-dir", default=str(HERE / ".chrome_profile"))
    parser.add_argument("--setup-session", action="store_true")
    parser.add_argument("--manual", action="store_true")
    parser.add_argument("--manual-wait", type=float, default=600.0)
    parser.add_argument("--description-delay-min", type=float, default=1.0,
                        help="Phase 2 minimum pause between publication URLs (seconds).")
    parser.add_argument("--description-delay-max", type=float, default=4.0,
                        help="Phase 2 maximum pause between publication URLs (seconds).")
    parser.add_argument("--skip-descriptions", action="store_true",
                        help="Skip Phase 2 publication description extraction.")
    return parser.parse_args()


def main():
    args = parse_args()
    if args.setup_session:
        from scholar_scraper.browser import setup_interactive_session
        setup_interactive_session(Path(args.user_data_dir), channel=args.browser_channel, timeout_s=args.timeout)
        return 0
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    migrate_output(output)
    paths = OutputPaths(output)
    paths.logs_dir.mkdir(parents=True, exist_ok=True)
    logging.basicConfig(filename=paths.log(), level=logging.INFO)
    url = args.url or ("" if args.from_snapshot else input("Enter Google Scholar profile URL: ").strip())
    result = execute_scraper_pipeline(
        url=url, output_dir=output, registry_path=args.registry, docx_path=Path(args.docx),
        from_snapshot=args.from_snapshot, headed=args.headed, delay=args.delay,
        timeout_s=args.timeout, max_show_more=args.max_show_more, browser_channel=args.browser_channel,
        persistent=args.persistent, user_data_dir=Path(args.user_data_dir),
        manual=args.manual, manual_wait_s=args.manual_wait, export_format=args.export_format,
        description_delay_min=args.description_delay_min,
        description_delay_max=args.description_delay_max,
        skip_descriptions=args.skip_descriptions)
    print(result.message)
    return result.exit_code


if __name__ == "__main__":
    sys.exit(main())
