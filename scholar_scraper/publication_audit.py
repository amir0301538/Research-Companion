"""Snapshot-only publication audit and controlled repair; no network requests."""
import json
import shutil
import hashlib
from collections import defaultdict
from datetime import datetime
from pathlib import Path
from uuid import uuid4

from .dataset_ops import dataset_lock, recover_deletion, _commit_files
from .id_registry import IdRegistry, publication_natural_key
from .output_paths import OutputPaths
from .reporting import load_existing_csvs
from .transform import transform
from .validator import validate_dataset


def audit_publications(root):
    from run_scraper import _snapshot
    root = Path(root)
    paths = OutputPaths(root)
    tables = load_existing_csvs(root)
    report = {"network_requests": 0, "proposed_ids_are_dry_run_only": True, "scholars": []}
    for scholar in tables["SCHOLARS"]:
        gid, sid = scholar["google_scholar_id"], scholar["scholar_id"]
        linked = {a["publication_id"] for a in tables["Authors Publications"] if a["scholar_id"] == sid}
        entry = dict(scholar_name=scholar["scholar_name"], google_scholar_id=gid, scholar_id=sid,
                     recorded_total=scholar["total_publications"], stored_publications=len(linked),
                     author_publication_relationships=len(linked), raw_count=None, requires_refresh=True)
        path = paths.profile_snapshot(gid)
        if path.exists():
            data = _snapshot(path)
            if data.google_scholar_id != gid:
                entry["reason"] = "Snapshot belongs to another scholar"
            else:
                groups = defaultdict(list)
                for row in data.publications:
                    if row.get("title"):
                        groups[publication_natural_key(row["title"], row.get("year"))].append(row)
                entry.update(raw_count=len(data.publications), initial_dom_rows=data.initial_row_count,
                             pagination_steps=data.pagination_steps, show_more_clicks=data.show_more_clicks,
                             final_dom_rows=data.final_row_count,
                             listing_complete=data.listing_complete,
                             successfully_parsed=sum(bool(r.get("title")) for r in data.publications),
                             old_title_year_unique=len(groups),
                             title_year_collision_groups=[rows for rows in groups.values() if len(rows) > 1],
                             requires_refresh=not data.listing_complete)
                replay = transform(data, scholar["last_synced_at"], registry=IdRegistry(paths.registry), existing_tables=tables)
                decisions = replay.stats.get("publication_decisions", [])
                missing = [d for d in decisions if d["status"] == "LINKED" and d["publication_id"] not in linked]
                entry.update(proposed_source_unique=len({d["publication_id"] for d in decisions}),
                             confirmed_duplicates=replay.stats["duplicates"], missing_records=missing,
                             validation_errors=replay.validation_errors,
                             reason="Missing distinct source identities" if missing else
                                    "Snapshot rows accounted for" if not replay.validation_errors else "Schema issues require review")
        else:
            entry["reason"] = "No scholar-scoped source snapshot; refresh required"
        report["scholars"].append(entry)
    return report


def repair_from_snapshot(root, google_id):
    from run_scraper import _execute_scraper_pipeline
    root = Path(root).resolve()
    paths = OutputPaths(root)
    with dataset_lock(root):
        recover_deletion(root)
        before_tables = load_existing_csvs(root)
        errors = validate_dataset(before_tables)
        if errors:
            raise ValueError(errors)
        before = audit_publications(root)
        target = next(s for s in before["scholars"] if s["google_scholar_id"] == google_id)
        if target["requires_refresh"]:
            raise ValueError("A complete matching snapshot is required for offline repair")
        backup = root.parent / f"{root.name}_publication_backup_{datetime.now():%Y%m%d_%H%M%S}_{uuid4().hex[:8]}"
        shutil.copytree(root, backup, ignore=shutil.ignore_patterns(".dataset.lock", ".deletion_transaction"))
        for source in root.rglob("*"):
            if source.is_file() and source.name != ".dataset.lock":
                if hashlib.sha256(source.read_bytes()).digest() != hashlib.sha256((backup / source.relative_to(root)).read_bytes()).digest():
                    raise IOError(f"Backup mismatch: {source}")
        result = _execute_scraper_pipeline(output_dir=root, from_snapshot=paths.profile_snapshot(google_id), refresh_existing=True)
        if result.status not in ("SUCCESS", "WARNING"):
            raise RuntimeError(result.message)
        after = audit_publications(root)
        report = dict(backup=str(backup), before=before, after=after,
                      correction_counts=result.publication_counts, status=result.status)
        _commit_files(root, {"reports/publication_count_audit.json": json.dumps(report, ensure_ascii=False, indent=2).encode("utf-8")})
        return report


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="output")
    parser.add_argument("--repair-google-id")
    args = parser.parse_args()
    if args.repair_google_id:
        report = repair_from_snapshot(args.output, args.repair_google_id)
        print(json.dumps({"backup": report["backup"], "counts": report["correction_counts"], "status": report["status"]}, indent=2))
    else:
        print(json.dumps(audit_publications(args.output), ensure_ascii=False, indent=2))
