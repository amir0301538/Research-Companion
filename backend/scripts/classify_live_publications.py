"""Classify live Oracle publications with the existing title-only classifier.

Rules preserved:
- title only (venue ignored)
- candidate areas come from original scholar areas plus model-suggested areas
- exactly one area per publication, or Unclassified
"""

from __future__ import annotations

import json
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NLP = ROOT / "nlp" / "Research-Companion"
sys.path.insert(0, str(NLP))

from classifier import classify, normalize_area, normalize_scholar_areas  # noqa: E402


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def numeric_id(value: str) -> int:
    return int(value)


def add_area(bucket: list[dict[str, str]], seen: set[str], area_id: str | None, name: str | None) -> None:
    if not area_id or not name or area_id in seen:
        return
    seen.add(area_id)
    bucket.append({"id": area_id, "name": name})


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: classify_live_publications.py <input.json> <output.json>", file=sys.stderr)
        return 1

    payload = load_json(Path(sys.argv[1]))
    bags = load_json(NLP / "bags_of_words.json")
    config = dict(load_json(NLP / "config.json"))
    config["venue_weight_factor"] = 0.0
    kept_areas = list(bags.keys())

    areas_by_scholar: dict[str, list[dict[str, str]]] = defaultdict(list)
    seen_by_scholar: dict[str, set[str]] = defaultdict(set)
    for row in payload["scholarAreas"]:
        add_area(
            areas_by_scholar[row["SCHOLAR_ID"]],
            seen_by_scholar[row["SCHOLAR_ID"]],
            row["RESEARCH_AREA_ID"],
            row["AREA_NAME"],
        )

    scholars_by_publication: dict[str, list[str]] = defaultdict(list)
    for row in payload["links"]:
        scholars_by_publication[row["PUBLICATION_ID"]].append(row["SCHOLAR_ID"])

    assignments = []
    classified = 0
    unclassified = 0
    mapping_misses = 0
    changed = 0
    reasons: dict[str, int] = defaultdict(int)

    for publication in payload["publications"]:
        pub_id = publication["PUBLICATION_ID"]
        title = publication.get("TITLE") or ""
        previous_id = publication.get("RESEARCH_AREA_ID")
        scholar_ids = scholars_by_publication.get(pub_id, [])

        scholar_area_rows = []
        seen_area_ids = set()
        for scholar_id in scholar_ids:
            for area in areas_by_scholar.get(scholar_id, []):
                add_area(scholar_area_rows, seen_area_ids, area["id"], area["name"])

        raw_names = [row["name"] for row in scholar_area_rows]
        normalized = normalize_scholar_areas(" | ".join(raw_names))
        result = classify(
            title,
            None,
            normalized,
            bags=bags,
            kept_areas=kept_areas,
            config=config,
        )
        reasons[result["reason"]] += 1

        assigned_id = None
        assigned_name = None
        if result["area"] != "Unclassified":
            matches = [
                row
                for row in scholar_area_rows
                if result["area"] in normalize_area(row["name"])
            ]
            if matches:
                chosen = min(matches, key=lambda row: numeric_id(row["id"]))
                assigned_id = chosen["id"]
                assigned_name = chosen["name"]
                classified += 1
            else:
                mapping_misses += 1
                unclassified += 1
        else:
            unclassified += 1

        if (assigned_id or None) != (previous_id or None):
            changed += 1

        assignments.append(
            {
                "publicationId": pub_id,
                "title": title,
                "previousResearchAreaId": previous_id,
                "classifiedArea": result["area"],
                "researchAreaId": assigned_id,
                "researchAreaName": assigned_name,
                "score": result["score"],
                "reason": result["reason"] if assigned_id or result["area"] == "Unclassified" else "NO_DB_AREA_MAP",
                "scholarIds": scholar_ids,
            }
        )

    output = {
        "total": len(assignments),
        "classified": classified,
        "unclassified": unclassified,
        "changed": changed,
        "mappingMisses": mapping_misses,
        "reasons": dict(reasons),
        "assignments": assignments,
    }
    Path(sys.argv[2]).write_text(json.dumps(output), encoding="utf-8")
    print(
        json.dumps(
            {
                "total": output["total"],
                "classified": classified,
                "unclassified": unclassified,
                "changed": changed,
                "mappingMisses": mapping_misses,
                "reasons": dict(reasons),
            }
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
