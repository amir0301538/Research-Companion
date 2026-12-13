"""Phase 2: extract publication descriptions from saved publication URLs.

Runs after Phase 1 has committed PUBLICATIONS with source_url values.
Does not reopen Scholar profiles to rediscover publications.
"""
from __future__ import annotations

import json
import logging
import random
import time
from collections import OrderedDict
from datetime import datetime
from pathlib import Path
from typing import Callable, Optional
from urllib.parse import urlparse

from playwright.sync_api import Error as PlaywrightError
from playwright.sync_api import TimeoutError as PlaywrightTimeout
from playwright.sync_api import sync_playwright

from .browser import (
    AccessBlockedError,
    ManualVerificationCancelled,
    ManualVerificationUnsuccessful,
    ProfileData,
    ScraperError,
    _await_manual_access,
    _check_blocked,
    _hold_visible_rate_limit,
    _launch,
    _launch_persistent,
    bring_browser_window_to_foreground,
    canonicalize_detail_url,
    is_valid_detail_url,
    redact_url,
    setup_diagnostic_listeners,
    DiagnosticNetworkStats,
)
from .dataset_ops import _commit_files, scoped_detail_path
from .description_extract import (
    STATUS_BLOCKED,
    STATUS_ERROR,
    STATUS_SKIPPED,
    STATUS_SUCCESS,
    STATUS_UNAVAILABLE,
    extract_description_from_html,
)
from .erd_schema import (
    CSV_FILES,
    DETAIL_CSV_FILES,
    DETAIL_ENTITIES,
    PUBLICATIONS_DESCRIPTION_COLUMN,
    csv_columns_for_entity,
)
from .frontpage_export import csv_bytes
from .output_paths import OutputPaths
from .reporting import load_existing_csvs, load_existing_detail_csvs
from .validator import validate_dataset

log = logging.getLogger(__name__)

TERMINAL_STATUSES = {STATUS_SUCCESS, STATUS_UNAVAILABLE, STATUS_SKIPPED}


def normalize_detail_row(row: dict) -> OrderedDict:
    columns = DETAIL_ENTITIES["PUBLICATION_DETAILS"]
    return OrderedDict((col, "" if row.get(col) is None else str(row.get(col, ""))) for col in columns)


def normalize_yearly_row(row: dict) -> OrderedDict:
    columns = DETAIL_ENTITIES["PUBLICATION_YEARLY_CITATIONS"]
    return OrderedDict((col, "" if row.get(col) is None else str(row.get(col, ""))) for col in columns)


def normalize_detail_tables(detail_tables: dict) -> dict:
    return {
        "PUBLICATION_DETAILS": [normalize_detail_row(r) for r in detail_tables.get("PUBLICATION_DETAILS", [])],
        "PUBLICATION_YEARLY_CITATIONS": [
            normalize_yearly_row(r) for r in detail_tables.get("PUBLICATION_YEARLY_CITATIONS", [])
        ],
    }


def _load_checkpoint(out_dir: Path, google_id: str) -> dict:
    path = scoped_detail_path(out_dir, google_id)
    if not path.exists():
        return {"publications": {}}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {"publications": {}}
    if not isinstance(data, dict):
        return {"publications": {}}
    pubs = data.get("publications")
    if not isinstance(pubs, dict):
        pubs = {}
    return {"publications": pubs}


def _save_checkpoint(out_dir: Path, google_id: str, snapshot: dict):
    path = scoped_detail_path(out_dir, google_id)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2), encoding="utf-8")


def _normalize_publication_rows(rows: list[dict]) -> list[OrderedDict]:
    cols = csv_columns_for_entity("PUBLICATIONS")
    normalized = []
    for row in rows:
        item = OrderedDict((c, "" if row.get(c) is None else str(row.get(c, ""))) for c in cols)
        if not item.get(PUBLICATIONS_DESCRIPTION_COLUMN):
            legacy = row.get("description")
            if legacy:
                item[PUBLICATIONS_DESCRIPTION_COLUMN] = str(legacy)
        normalized.append(item)
    return normalized


def _apply_description_to_publications(
    tables: dict,
    *,
    publication_id: str,
    source_url: str,
    description: str,
) -> bool:
    """
    Write Description onto the matching publications.csv row.

    Match by stable publication_id first, then by canonical source_url.
    Never overwrite a non-empty prior Description with empty text.
    Returns True when a row was matched (updated or left intact).
    """
    pubs = _normalize_publication_rows(tables.get("PUBLICATIONS", []))
    tables["PUBLICATIONS"] = pubs
    text = "" if description is None else str(description)
    pid = str(publication_id or "").strip()
    url = canonicalize_detail_url(source_url or "")
    target = None
    if pid:
        for row in pubs:
            if str(row.get("publication_id") or "").strip() == pid:
                target = row
                break
    if target is None and url:
        for row in pubs:
            if canonicalize_detail_url(row.get("source_url") or "").lower() == url.lower():
                target = row
                break
    if target is None:
        return False
    prior = (target.get(PUBLICATIONS_DESCRIPTION_COLUMN) or "").strip()
    if text.strip():
        target[PUBLICATIONS_DESCRIPTION_COLUMN] = text
    elif not prior:
        target[PUBLICATIONS_DESCRIPTION_COLUMN] = ""
    # else: keep prior non-empty Description
    return True


def _detail_replacements(detail_tables: dict) -> dict:
    normalized = normalize_detail_tables(detail_tables)
    return {
        f"system/historical/{DETAIL_CSV_FILES[entity]}": csv_bytes(DETAIL_ENTITIES[entity], normalized[entity])
        for entity in DETAIL_CSV_FILES
    }


def _commit_details(
    out_dir: Path,
    detail_tables: dict,
    tables: Optional[dict] = None,
    extra: Optional[dict] = None,
):
    out_dir = Path(out_dir)
    core_tables = tables if tables is not None else load_existing_csvs(out_dir)
    core_tables["PUBLICATIONS"] = _normalize_publication_rows(core_tables.get("PUBLICATIONS", []))
    normalized = normalize_detail_tables(detail_tables)
    errors = validate_dataset(core_tables, detail_tables=normalized)
    if errors:
        raise ScraperError("Phase 2 detail validation failed: " + "; ".join(errors[:5]))
    replacements = _detail_replacements(normalized)
    replacements.update({
        f"csv/{CSV_FILES['PUBLICATIONS']}": csv_bytes(
            csv_columns_for_entity("PUBLICATIONS"), core_tables["PUBLICATIONS"]
        ),
    })
    # Mirror Description into selected_scope publications.csv when that tree exists.
    scope_root = out_dir / "selected_scope"
    scope_csv_dir = scope_root / "csv"
    if scope_csv_dir.exists() or (scope_root / "csv" / CSV_FILES["PUBLICATIONS"]).exists():
        try:
            from .frontpage_export import load_images
            from .target_scope import selected_scope_dataset
            scoped, scoped_images = selected_scope_dataset(core_tables, load_images(out_dir))
            scoped_pubs = _normalize_publication_rows(scoped.get("PUBLICATIONS", []))
            replacements[f"selected_scope/csv/{CSV_FILES['PUBLICATIONS']}"] = csv_bytes(
                csv_columns_for_entity("PUBLICATIONS"), scoped_pubs,
            )
            scope_json = scope_root / "json" / "dataset.json"
            if scope_json.exists():
                try:
                    payload = json.loads(scope_json.read_text(encoding="utf-8"))
                except (json.JSONDecodeError, OSError, TypeError):
                    payload = {}
                if isinstance(payload, dict):
                    payload["PUBLICATIONS"] = scoped_pubs
                    payload["SCHOLAR_IMAGES"] = scoped_images
                    replacements["selected_scope/json/dataset.json"] = (
                        json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
                    ).encode("utf-8")
        except Exception:
            replacements[f"selected_scope/csv/{CSV_FILES['PUBLICATIONS']}"] = replacements[
                f"csv/{CSV_FILES['PUBLICATIONS']}"
            ]
    json_path = OutputPaths(out_dir).json_export
    if json_path.exists():
        try:
            payload = json.loads(json_path.read_text(encoding="utf-8"))
            if isinstance(payload, dict):
                payload["PUBLICATIONS"] = list(core_tables["PUBLICATIONS"])
                payload["PUBLICATION_DETAILS"] = list(normalized["PUBLICATION_DETAILS"])
                payload["PUBLICATION_YEARLY_CITATIONS"] = list(
                    normalized["PUBLICATION_YEARLY_CITATIONS"])
                replacements["json/dataset.json"] = (
                    json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
                ).encode("utf-8")
        except (json.JSONDecodeError, OSError, TypeError):
            pass
    if extra:
        replacements.update(extra)
    _commit_files(out_dir, replacements)


def _upsert_detail(detail_tables: dict, row: OrderedDict):
    rows = detail_tables.setdefault("PUBLICATION_DETAILS", [])
    pid = row["publication_id"]
    for idx, existing in enumerate(rows):
        if str(existing.get("publication_id")) == str(pid):
            rows[idx] = row
            return
    rows.append(row)


def queue_publications_for_scholar(tables: dict, scholar_id: str) -> list[dict]:
    """Return linked publications with valid saved source URLs for Phase 2."""
    linked = {
        r["publication_id"]
        for r in tables.get("Authors Publications", [])
        if r.get("scholar_id") == scholar_id
    }
    pubs_by_id = {r["publication_id"]: r for r in tables.get("PUBLICATIONS", [])}
    queue = []
    seen_urls = set()
    for pid in sorted(linked, key=lambda x: int(x) if str(x).isdigit() else str(x)):
        pub = pubs_by_id.get(pid)
        if not pub:
            continue
        url = canonicalize_detail_url(pub.get("source_url") or "")
        if not is_valid_detail_url(url):
            continue
        key = url.lower()
        if key in seen_urls:
            continue
        seen_urls.add(key)
        queue.append({
            "publication_id": pid,
            "scholar_id": scholar_id,
            "title": pub.get("title") or "",
            "authors_text": pub.get("authors_text") or "",
            "publication_year": pub.get("publication_year") or "",
            "citation_count": pub.get("citation_count") or "",
            "source_url": url,
        })
    return queue


def _should_skip(checkpoint_entry: Optional[dict], existing_detail: Optional[dict], url: str) -> bool:
    if checkpoint_entry:
        status = (checkpoint_entry.get("status") or "").upper()
        prior_url = canonicalize_detail_url(checkpoint_entry.get("publication_url") or "")
        if status in TERMINAL_STATUSES and prior_url.lower() == url.lower():
            return True
    if existing_detail:
        status = (existing_detail.get("description_extraction_status") or "").upper()
        prior_url = canonicalize_detail_url(
            existing_detail.get("description_source_url")
            or existing_detail.get("publication_url")
            or ""
        )
        if status in TERMINAL_STATUSES and prior_url.lower() == url.lower():
            return True
    return False


def _phase2_pause(min_s: float, max_s: float):
    low = max(0.0, float(min_s))
    high = max(low, float(max_s))
    time.sleep(random.uniform(low, high))


def extract_description_phase(
    out_dir: Path,
    google_id: str,
    scholar_id: str,
    researcher_name: str = "",
    headed: bool = False,
    delay_min: float = 1.0,
    delay_max: float = 4.0,
    timeout_s: float = 45.0,
    browser_channel: str = "auto",
    persistent: bool = False,
    user_data_dir: Optional[Path] = None,
    manual: bool = False,
    manual_wait_s: float = 600.0,
    progress_callback: Optional[Callable[[dict], None]] = None,
    manual_cancel_event=None,
    preview_callback=None,
    preview_interval_s: float = 1.0,
) -> dict:
    """
    Phase 2: open each saved publication URL, extract description, persist progress.

    Returns a summary dict for reports / PipelineResult.
    """
    emit = progress_callback or (lambda event: None)
    out_dir = Path(out_dir)
    tables = load_existing_csvs(out_dir)
    detail_tables = normalize_detail_tables(load_existing_detail_csvs(out_dir))
    details_by_pid = {r["publication_id"]: r for r in detail_tables["PUBLICATION_DETAILS"]}
    queue = queue_publications_for_scholar(tables, scholar_id)
    checkpoint = _load_checkpoint(out_dir, google_id)
    cp_pubs = checkpoint.setdefault("publications", {})

    total = len(queue)
    succeeded = skipped = unavailable = failed = blocked = 0
    attempted = 0
    stamp = datetime.now().astimezone().strftime("%Y-%m-%d %H:%M:%S")

    emit(dict(
        phase="step2_starting",
        status=f"Extracting Publication Descriptions: 0 / {total}",
        message=f"Phase 2 starting — {total} saved publication URL(s) queued for {researcher_name or google_id}.",
        google_scholar_id=google_id,
        researcher_name=researcher_name,
        publications_found=total,
        publications_processed=0,
        descriptions_succeeded=0,
        descriptions_unavailable=0,
        descriptions_skipped=0,
        descriptions_failed=0,
        progress_pct=90,
    ))

    if total == 0:
        emit(dict(
            phase="step2_completed",
            status="Extracting Publication Descriptions: 0 / 0",
            message="Phase 2 skipped — no valid saved publication URLs for this scholar.",
            google_scholar_id=google_id,
            researcher_name=researcher_name,
            publications_found=0,
            publications_processed=0,
            progress_pct=100,
        ))
        return dict(
            attempted_this_run=0, succeeded_total=0, failed_this_run=0, skipped=0,
            unavailable=0, blocked=False, total_queued=0,
        )

    pending = []
    for item in queue:
        pid = item["publication_id"]
        url = item["source_url"]
        if _should_skip(cp_pubs.get(pid), details_by_pid.get(pid), url):
            skipped += 1
            continue
        pending.append(item)

    if not pending:
        emit(dict(
            phase="step2_completed",
            status=f"Extracting Publication Descriptions: {total} / {total}",
            message=(
                f"Phase 2 complete — all {total} publication URL(s) already processed "
                f"(skipped duplicates / prior results)."
            ),
            google_scholar_id=google_id,
            researcher_name=researcher_name,
            publications_found=total,
            publications_processed=total,
            descriptions_skipped=skipped,
            progress_pct=100,
        ))
        return dict(
            attempted_this_run=0, succeeded_total=skipped, failed_this_run=0, skipped=skipped,
            unavailable=0, blocked=False, total_queued=total,
        )

    timeout_ms = int(timeout_s * 1000)
    browser_meta = ProfileData(requested_url=queue[0]["source_url"])
    done_count = skipped

    with sync_playwright() as p:
        browser = None
        context = None
        preview = None
        try:
            if persistent:
                pdir = Path(user_data_dir or (Path.cwd() / ".chrome_profile"))
                context = _launch_persistent(
                    p, pdir, headless=not (headed or manual), channel=browser_channel,
                    data=browser_meta, timeout_ms=timeout_ms,
                )
                page = context.pages[0] if context.pages else context.new_page()
            else:
                browser = _launch(p, headless=not (headed or manual), channel=browser_channel, data=browser_meta)
                context = browser.new_context(locale="en-US", viewport={"width": 1280, "height": 900})
                page = context.new_page()
            page.set_default_timeout(timeout_ms)
            stats = DiagnosticNetworkStats()
            setup_diagnostic_listeners(page, stats, log)

            if preview_callback is not None:
                try:
                    from .browser_preview import BrowserPreview
                    preview = BrowserPreview(
                        page, preview_callback, google_id, interval=preview_interval_s)
                    preview.start()
                except Exception as exc:
                    log.warning("Phase 2 preview unavailable: %s", exc)
            if headed or manual:
                bring_browser_window_to_foreground(page)

            for item in pending:
                pid = item["publication_id"]
                url = item["source_url"]
                attempted += 1
                idx = done_count + 1
                emit(dict(
                    phase="step2_extracting",
                    status=f"Extracting Publication Descriptions: {idx} / {total}",
                    preview_status="Navigating to Publication",
                    message=f"Opening publication URL ({idx}/{total}): {item.get('title') or pid}",
                    google_scholar_id=google_id,
                    researcher_name=researcher_name,
                    publications_found=total,
                    publications_processed=idx,
                    publication_id=pid,
                    progress_pct=90 + min(9, int(9 * idx / max(total, 1))),
                ))
                try:
                    try:
                        resp = page.goto(url, wait_until="domcontentloaded", timeout=timeout_ms)
                    except (PlaywrightTimeout, PlaywrightError) as nav_err:
                        _check_blocked(page, stats=stats)
                        raise ScraperError(f"Could not open publication URL for {pid}: {nav_err}") from nav_err

                    http_status = resp.status if resp else None
                    try:
                        _check_blocked(page, status=http_status, stats=stats)
                    except AccessBlockedError as blk:
                        cp_pubs[pid] = {
                            "publication_id": pid,
                            "scholar_id": scholar_id,
                            "publication_url": url,
                            "status": STATUS_BLOCKED,
                            "block_reason": str(blk),
                            "metadata": {"title": item.get("title") or ""},
                        }
                        _save_checkpoint(out_dir, google_id, checkpoint)
                        emit(dict(
                            phase="step2_blocked",
                            status="Scraping Paused",
                            preview_status="HTTP 429 • Rate Limited" if getattr(blk, "http_status", None) == 429
                            else "Scraping Paused",
                            message=(
                                f"Phase 2 paused on publication {pid}. "
                                f"Server temporarily limited requests or challenged access. {blk} "
                                f"URL: {redact_url(url)}. Use Manual Verification Mode to resume when appropriate."
                            ),
                            google_scholar_id=google_id,
                            researcher_name=researcher_name,
                            publication_id=pid,
                            publications_found=total,
                            publications_processed=idx,
                            stopped_by_block=True,
                            blocked_url=redact_url(url),
                            progress_pct=0,
                        ))
                        if not manual:
                            blocked += 1
                            if headed or manual:
                                try:
                                    _hold_visible_rate_limit(
                                        page, str(blk), manual_wait_s,
                                        progress_callback=emit,
                                        cancel_event=manual_cancel_event,
                                        blocked_url=url,
                                        http_status=getattr(blk, "http_status", None) or 429,
                                    )
                                except ManualVerificationCancelled:
                                    raise
                            raise
                        try:
                            from .browser import JS_PAGE_STATE
                            manual_state = page.evaluate(JS_PAGE_STATE)
                        except PlaywrightError:
                            manual_state = "unknown"
                        if manual_state != "captcha":
                            emit(dict(
                                phase="manual_rate_limited",
                                status="HTTP 429 • Rate Limited",
                                preview_status="HTTP 429 • Rate Limited",
                                message=(
                                    "Server temporarily limited requests (HTTP 429). "
                                    "No interactive CAPTCHA is available. Phase 2 paused; browser stays open. "
                                    f"URL: {redact_url(url)}. No automatic retry."
                                ),
                                blocked_url=redact_url(url),
                                http_status=getattr(blk, "http_status", None),
                            ))
                            if headed or manual:
                                try:
                                    _hold_visible_rate_limit(
                                        page, str(blk), manual_wait_s,
                                        progress_callback=emit,
                                        cancel_event=manual_cancel_event,
                                        blocked_url=url,
                                        http_status=getattr(blk, "http_status", None) or 429,
                                    )
                                except ManualVerificationCancelled:
                                    raise
                            raise AccessBlockedError(
                                f"{blk} No interactive CAPTCHA is available for manual verification.",
                                block_kind="http_429_no_challenge" if getattr(blk, "http_status", None) == 429
                                else "sorry_page_no_challenge",
                                http_status=getattr(blk, "http_status", None),
                            ) from blk
                        _await_manual_access(
                            page, browser_meta, str(blk), manual_wait_s,
                            expected_state="detail",
                            progress_callback=emit,
                            cancel_event=manual_cancel_event,
                            stats=stats,
                        )
                        http_status = stats.last_main_frame_status
                        _check_blocked(page, status=http_status, stats=stats)

                    html = page.content()
                    page_url = page.url or url
                    extracted = extract_description_from_html(html, page_url)
                    # Prefer Scholar citation panel description when meta tags are generic site blurbs
                    if extracted.method in ("og_description",) and "scholar.google." in (urlparse(page_url).netloc or ""):
                        from .description_extract import _section_abstract, METHOD_HTML_CONTAINER
                        section_text, section_method = _section_abstract(html)
                        if section_text:
                            extracted.text = section_text
                            extracted.method = section_method or METHOD_HTML_CONTAINER
                            extracted.status = STATUS_SUCCESS

                    status = extracted.status
                    if status == STATUS_SUCCESS and not extracted.text:
                        status = STATUS_UNAVAILABLE
                    if not extracted.text:
                        status = STATUS_UNAVAILABLE
                        extracted.method = extracted.method or "unavailable"

                    row = normalize_detail_row({
                        "publication_id": pid,
                        "scholar_id": scholar_id,
                        "title": item.get("title") or "",
                        "authors_text": item.get("authors_text") or "",
                        "publication_year": item.get("publication_year") or "",
                        "citation_count": item.get("citation_count") or "",
                        "description": extracted.text,
                        "publication_url": url,
                        "publisher_url": page_url if page_url != url else "",
                        "doi": "",
                        "last_synced_at": stamp,
                        "description_source_url": extracted.source_url or page_url or url,
                        "description_extraction_status": status,
                        "description_extraction_method": extracted.method,
                        "description_retrieved_at": stamp,
                    })
                    # Preserve DOI / bibliographic fields from a prior detail row when present
                    prior = details_by_pid.get(pid)
                    if prior:
                        for key in ("publication_date", "journal", "volume", "issue", "pages", "publisher", "doi", "publisher_url"):
                            if prior.get(key) and not row.get(key):
                                row[key] = prior[key]

                    _upsert_detail(detail_tables, row)
                    details_by_pid[pid] = row
                    # Persist Description on the exported publications.csv row (not a separate file).
                    _apply_description_to_publications(
                        tables,
                        publication_id=pid,
                        source_url=url,
                        description=extracted.text if status == STATUS_SUCCESS else "",
                    )
                    cp_pubs[pid] = {
                        "publication_id": pid,
                        "scholar_id": scholar_id,
                        "publication_url": url,
                        "status": status,
                        "method": extracted.method,
                        "metadata": {"title": item.get("title") or ""},
                    }
                    _save_checkpoint(out_dir, google_id, checkpoint)
                    _commit_details(
                        out_dir,
                        detail_tables,
                        tables=tables,
                        extra={f"system/checkpoints/{google_id}.json": json.dumps(
                            checkpoint, ensure_ascii=False, indent=2).encode("utf-8")},
                    )

                    if status == STATUS_SUCCESS:
                        succeeded += 1
                    else:
                        unavailable += 1
                    done_count += 1
                    emit(dict(
                        phase="step2_extracting",
                        status=f"Extracting Publication Descriptions: {done_count} / {total}",
                        message=(
                            f"Description {status.lower()} for publication {pid} "
                            f"via {extracted.method} ({done_count}/{total})."
                        ),
                        google_scholar_id=google_id,
                        researcher_name=researcher_name,
                        publications_found=total,
                        publications_processed=done_count,
                        descriptions_succeeded=succeeded,
                        descriptions_unavailable=unavailable,
                        descriptions_skipped=skipped,
                        descriptions_failed=failed,
                        progress_pct=90 + min(9, int(9 * done_count / max(total, 1))),
                    ))
                    _phase2_pause(delay_min, delay_max)

                except (AccessBlockedError, ManualVerificationCancelled, ManualVerificationUnsuccessful):
                    raise
                except Exception as exc:
                    failed += 1
                    done_count += 1
                    log.exception("Phase 2 failed for publication %s", pid)
                    cp_pubs[pid] = {
                        "publication_id": pid,
                        "scholar_id": scholar_id,
                        "publication_url": url,
                        "status": STATUS_ERROR,
                        "error": str(exc),
                        "metadata": {"title": item.get("title") or ""},
                    }
                    _save_checkpoint(out_dir, google_id, checkpoint)
                    emit(dict(
                        phase="step2_extracting",
                        status=f"Extracting Publication Descriptions: {done_count} / {total}",
                        message=f"Description extraction error for publication {pid}: {exc}",
                        google_scholar_id=google_id,
                        researcher_name=researcher_name,
                        publications_found=total,
                        publications_processed=done_count,
                        descriptions_failed=failed,
                        progress_pct=90 + min(9, int(9 * done_count / max(total, 1))),
                    ))
                    _phase2_pause(delay_min, delay_max)

        finally:
            if preview is not None:
                try:
                    preview.close()
                except Exception:
                    pass
            try:
                if context is not None:
                    context.close()
            except Exception:
                pass
            try:
                if browser is not None:
                    browser.close()
            except Exception:
                pass

    summary = dict(
        attempted_this_run=attempted,
        succeeded_total=succeeded + skipped,
        succeeded_this_run=succeeded,
        failed_this_run=failed,
        skipped=skipped,
        unavailable=unavailable,
        blocked=bool(blocked),
        total_queued=total,
    )
    emit(dict(
        phase="step2_completed",
        status=f"Extracting Publication Descriptions: {done_count} / {total}",
        message=(
            f"Phase 2 finished — succeeded: {succeeded}, unavailable: {unavailable}, "
            f"skipped: {skipped}, failed: {failed}."
        ),
        google_scholar_id=google_id,
        researcher_name=researcher_name,
        publications_found=total,
        publications_processed=done_count,
        descriptions_succeeded=succeeded,
        descriptions_unavailable=unavailable,
        descriptions_skipped=skipped,
        descriptions_failed=failed,
        progress_pct=100,
        detail_summary=summary,
    ))
    return summary
