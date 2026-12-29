"""Suggest additive research areas for live Oracle scholars using flan-t5-large."""

from __future__ import annotations

import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NLP = ROOT / "nlp" / "Research-Companion"
sys.path.insert(0, str(NLP))

from classifier import normalize_area, normalize_scholar_areas  # noqa: E402
from generate_bags_hf import FlanT5BagGenerator  # noqa: E402
from run import load_json  # noqa: E402
from suggest_scholar_areas import run_suggestion  # noqa: E402

MIN_AREAS = 4


def map_canonical_to_db_area(canonical: str, areas: list[dict]) -> dict | None:
    matches = []
    for row in areas:
        names = normalize_area(row["AREA_NAME"])
        if canonical in names or row["AREA_NAME"].strip().lower() == canonical:
            matches.append(row)
    if not matches:
        return None
    exact = [row for row in matches if row["AREA_NAME"].strip().lower() == canonical]
    pool = exact or matches
    return min(pool, key=lambda row: (len(row["AREA_NAME"]), int(row["RESEARCH_AREA_ID"])))


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: suggest_scholar_areas_live.py <input.json> <output.json>", file=sys.stderr)
        return 1

    payload = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    bags = load_json(NLP / "bags_of_words.json")
    model_path = NLP / "models" / "flan-t5-large"

    areas_by_scholar: dict[str, list[str]] = defaultdict(list)
    for row in payload["scholarAreas"]:
        areas_by_scholar[row["SCHOLAR_ID"]].append(row["AREA_NAME"])

    existing_suggestions: dict[str, set[str]] = defaultdict(set)
    for row in payload["scholarAreas"]:
        if str(row.get("SOURCE") or "").upper() == "MODEL":
            existing_suggestions[row["SCHOLAR_ID"]].add(str(row.get("AREA_NAME") or "").lower())

    processed_file = Path(sys.argv[2]).with_name("processed-scholars.json")
    processed_scholars = set()
    if processed_file.exists():
        processed_payload = json.loads(processed_file.read_text(encoding="utf-8"))
        processed_scholars = {str(item) for item in (processed_payload.get("scholarIds") or [])}

    titles_by_scholar: dict[str, list[str]] = defaultdict(list)
    pubs = {row["PUBLICATION_ID"]: row for row in payload["publications"]}
    unclassified_by_scholar: dict[str, int] = defaultdict(int)
    for link in payload["links"]:
        pub = pubs.get(link["PUBLICATION_ID"])
        if not pub:
            continue
        if pub.get("TITLE"):
            titles_by_scholar[link["SCHOLAR_ID"]].append(pub["TITLE"])
        if not pub.get("RESEARCH_AREA_ID"):
            unclassified_by_scholar[link["SCHOLAR_ID"]] += 1

    scholars = {row["SCHOLAR_ID"]: row for row in payload["scholars"]}
    targets = []
    skipped = {"NO_TITLED_PUBLICATIONS": 0, "NO_CLASSIFICATION_NEED": 0, "ALREADY_HAS_MODEL_AREAS": 0, "ALREADY_PROCESSED": 0}
    for scholar_id, scholar in scholars.items():
        titles = titles_by_scholar.get(scholar_id) or []
        original = areas_by_scholar.get(scholar_id) or []
        unclassified = unclassified_by_scholar.get(scholar_id, 0)
        reason = None
        if not titles:
            reason = "NO_TITLED_PUBLICATIONS"
        elif not (len(original) < MIN_AREAS or unclassified > 0):
            reason = "NO_CLASSIFICATION_NEED"
        elif existing_suggestions.get(scholar_id):
            reason = "ALREADY_HAS_MODEL_AREAS"
        elif scholar_id in processed_scholars:
            reason = "ALREADY_PROCESSED"
        if reason:
            skipped[reason] += 1
            print(json.dumps({
                "scholarId": scholar_id,
                "name": scholar.get("SCHOLAR_NAME"),
                "decision": "SKIP",
                "reason": reason,
                "areas": len(original),
                "titledPublications": len(titles),
                "unclassifiedPublications": unclassified,
            }))
            continue
        targets.append(scholar_id)
        print(json.dumps({
            "scholarId": scholar_id,
            "name": scholar.get("SCHOLAR_NAME"),
            "decision": "PROCESS",
            "reason": "FEW_AREAS_OR_UNCLASSIFIED_PUBLICATIONS",
            "areas": len(original),
            "titledPublications": len(titles),
            "unclassifiedPublications": unclassified,
        }))

    print(json.dumps({
        "scholarsConsidered": len(targets),
        "scholarsSkipped": skipped,
        "model": str(model_path),
    }))
    generator = FlanT5BagGenerator(model_path, device="cpu", max_new_tokens=64) if targets else None

    suggestions = []
    skipped_unmapped = 0
    for index, scholar_id in enumerate(targets, start=1):
        scholar = scholars[scholar_id]
        raw_areas = areas_by_scholar.get(scholar_id) or []
        titles = titles_by_scholar.get(scholar_id) or []
        print(f"Processing scholar: {scholar.get('SCHOLAR_NAME') or scholar_id}")
        result = run_suggestion(
            scholar_name=scholar.get("SCHOLAR_NAME") or scholar_id,
            raw_areas=raw_areas,
            titles=titles,
            bags=bags,
            generator=generator,
            max_suggest=4,
            generate_bags=False,
            skip_model_suggest=False,
        )
        current = set(normalize_scholar_areas(" | ".join(raw_areas)))
        for canonical in result.get("suggested_areas") or []:
            key = str(canonical).strip().lower()
            if not key or key in current:
                continue
            mapped = map_canonical_to_db_area(key, payload["areas"])
            area_name = mapped["AREA_NAME"] if mapped else key
            if not mapped:
                skipped_unmapped += 1
                print(f"  new model area: {canonical}")
            suggestions.append(
                {
                    "scholarId": scholar_id,
                    "researchAreaId": mapped["RESEARCH_AREA_ID"] if mapped else None,
                    "areaName": area_name,
                    "canonicalName": key,
                    "source": "MODEL",
                }
            )
            print(f"  + {area_name} ({key})")

    output = {
        "scholarsProcessed": len(targets),
        "processedScholarIds": targets,
        "suggestions": suggestions,
        "skippedUnmapped": skipped_unmapped,
    }
    Path(sys.argv[2]).write_text(json.dumps(output, indent=2), encoding="utf-8")
    print(json.dumps({
        "scholarsProcessed": len(targets),
        "newSuggestions": len(suggestions),
        "skippedUnmapped": skipped_unmapped,
    }))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
