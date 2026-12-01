"""Backed-up, transactional HEI normalization; no scholar deletion."""
import hashlib
import json
import shutil
from copy import deepcopy
from datetime import datetime
from pathlib import Path
from uuid import uuid4
from urllib.parse import urlparse

from .dataset_ops import dataset_lock, recover_deletion
from .frontpage_export import commit_export, load_images
from .id_registry import IdRegistry, hei_natural_key
from .output_paths import OutputPaths
from .reporting import load_existing_csvs
from .university_catalog import normalize_affiliation, resolve_university
from .validator import DatasetValidationError, validate_dataset


LEGACY = (
    ("FAST National University of Computer and Emerging Sciences", ("fast", "nuces", "national university of computer and emerging sciences")),
    ("SZABIST University", ("szabist", "shaheed zulfikar ali bhutto institute of science and technology")),
)


def normalization_plan(tables, registry):
    result = deepcopy(tables)
    groups, reviews = {}, []
    for row in tables["HEIs"]:
        match = resolve_university(row["hei_name"], urlparse(row.get("website_url", "")).hostname)
        metadata = None
        if match.status == "MATCHED":
            metadata = match.university.metadata()
        elif match.status in ("AMBIGUOUS", "CONFLICT"):
            reviews.append({"hei_id": row["hei_id"], "reason": match.status, "candidates": match.candidates})
        else:
            text = " " + normalize_affiliation(row["hei_name"]) + " "
            legacy = [name for name, aliases in LEGACY if any(" " + normalize_affiliation(a) + " " in text for a in aliases)]
            if len(legacy) == 1:
                metadata = dict(hei_name=legacy[0], target_university="0")
        identity = metadata["hei_name"] if metadata else row["hei_name"]
        groups.setdefault(identity, []).append((row, metadata))
    mapping, heis = [], []
    for identity, group in groups.items():
        # Prefer an already canonical row; otherwise keep the earliest ID.
        metadata = group[0][1] or {}
        registered_id = registry.get_id("HEIs", hei_natural_key(identity, metadata.get("country", group[0][0]["country"])))
        group.sort(key=lambda pair: (pair[0]["hei_id"] != registered_id,
                                     pair[0]["hei_name"] != identity, int(pair[0]["hei_id"])))
        old, metadata = group[0]
        canonical = dict(old)
        canonical["target_university"] = "0"
        canonical.update(metadata or {})
        heis.append(canonical)
        old_key = hei_natural_key(old["hei_name"], old["country"])
        new_key = hei_natural_key(canonical["hei_name"], canonical["country"])
        bucket = registry._data["HEIs"]
        if old_key != new_key:
            if new_key in bucket["entries"] and bucket["entries"][new_key]["id"] != int(old["hei_id"]):
                raise ValueError(f"Canonical registry key is already reserved: {new_key}; manual review required")
            entry = bucket["entries"].pop(old_key)
            bucket.setdefault("historical_keys", {})[old_key] = dict(entry)
            entry["label"] = canonical["hei_name"]
            bucket["entries"][new_key] = entry
        for previous, _ in group:
            affected = [s for s in result["SCHOLARS"] if s["hei_id"] == previous["hei_id"]]
            for scholar in affected:
                scholar["hei_id"] = canonical["hei_id"]
            mapping.append(dict(old_hei_id=previous["hei_id"], old_hei_name=previous["hei_name"],
                canonical_hei_id=canonical["hei_id"], canonical_hei_name=canonical["hei_name"],
                affected_scholars=len(affected), action="MERGED" if previous["hei_id"] != canonical["hei_id"] else
                "CANONICALIZED" if previous != canonical else "PRESERVED", target_university=canonical["target_university"]))
    result["HEIs"] = heis
    registry._validate_and_rebuild_index()
    registry.sync_from_tables(result)
    errors = validate_dataset(result)
    if errors:
        raise DatasetValidationError(errors)
    return result, {"mapping": mapping, "review": reviews, "validation_errors": errors}


def normalize_heis(out_dir):
    root = Path(out_dir).resolve()
    paths = OutputPaths(root)
    with dataset_lock(root):
        recover_deletion(root)
        before = load_existing_csvs(root)
        errors = validate_dataset(before)
        if errors:
            raise DatasetValidationError(errors)
        registry = IdRegistry(paths.registry)
        registry.sync_from_tables(before)
        after, report = normalization_plan(before, registry)
        backup = root.parent / f"{root.name}_hei_backup_{datetime.now():%Y%m%d_%H%M%S}_{uuid4().hex[:8]}"
        shutil.copytree(root, backup, ignore=shutil.ignore_patterns(".dataset.lock", ".deletion_transaction"))
        for source in root.rglob("*"):
            if source.is_file() and source.name != ".dataset.lock":
                saved = backup / source.relative_to(root)
                if hashlib.sha256(source.read_bytes()).digest() != hashlib.sha256(saved.read_bytes()).digest():
                    raise IOError(f"Backup verification failed: {source}")
        report.update(backup=str(backup), counts_before={k: len(v) for k, v in before.items()},
                      counts_after={k: len(v) for k, v in after.items()})
        extra = {"system/id_registry.json": json.dumps({"version": 1, "entities": registry._data}, indent=2).encode(),
                 "reports/hei_normalization_report.json": json.dumps(report, indent=2).encode()}
        commit_export(root, after, load_images(root), extra)
        return report


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", default="output")
    print(json.dumps(normalize_heis(parser.parse_args().output), indent=2))
