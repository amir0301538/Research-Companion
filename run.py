"""Run publication research-area classification over the full CSV."""

from __future__ import annotations

import argparse
import csv
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

from classifier import classify, compute_kept_areas_from_rows, normalize_scholar_areas

ROOT = Path(__file__).resolve().parent
DEFAULT_INPUT = Path(r"D:\nlp\Full data.csv")
DEFAULT_OUTPUT = ROOT / "output" / "classified.csv"
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_CONFIG = ROOT / "config.json"


def load_json(path: Path) -> Any:
    with path.open(encoding="utf-8") as f:
        return json.load(f)


def classify_row(
    row: Dict[str, str],
    *,
    bags: Dict[str, List[str]],
    kept_areas: List[str],
    config: Dict[str, Any],
) -> Dict[str, Any]:
    areas = normalize_scholar_areas(row.get("SCHOLAR_RESEARCH_AREAS", ""))
    return classify(
        row.get("PUBLICATION_TITLE", ""),
        row.get("PUBLICATION_VENUE", ""),
        areas,
        bags=bags,
        kept_areas=kept_areas,
        config=config,
    )


def run(
    input_csv: Path,
    output_csv: Path,
    bags_path: Path,
    config_path: Path,
) -> Dict[str, Any]:
    bags = load_json(bags_path)
    config = load_json(config_path)
    min_scholars = int(config.get("min_scholars_per_area", 2))

    with input_csv.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        fieldnames = list(reader.fieldnames or [])
        rows = list(reader)

    kept_areas, area_scholars, _ = compute_kept_areas_from_rows(rows, min_scholars)

    out_fields = list(fieldnames)
    for col in ("PUBLICATION_RESEARCH_AREA", "MATCH_SCORE", "MATCHED_WORDS", "REASON"):
        if col not in out_fields:
            out_fields.append(col)

    classified = 0
    reason_counts: Dict[str, int] = {}
    area_counts: Dict[str, int] = {}

    output_csv.parent.mkdir(parents=True, exist_ok=True)
    with output_csv.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=out_fields, extrasaction="ignore")
        writer.writeheader()
        for row in rows:
            result = classify_row(row, bags=bags, kept_areas=kept_areas, config=config)
            out = dict(row)
            out["PUBLICATION_RESEARCH_AREA"] = result["area"]
            out["MATCH_SCORE"] = result["score"]
            out["MATCHED_WORDS"] = " | ".join(result["matched_words"])
            out["REASON"] = result["reason"]
            writer.writerow(out)

            reason_counts[result["reason"]] = reason_counts.get(result["reason"], 0) + 1
            if result["area"] != "Unclassified":
                classified += 1
                area_counts[result["area"]] = area_counts.get(result["area"], 0) + 1

    summary = {
        "total_rows": len(rows),
        "classified": classified,
        "coverage_all": classified / len(rows) if rows else 0.0,
        "kept_areas": kept_areas,
        "kept_area_scholar_counts": {a: len(area_scholars[a]) for a in kept_areas},
        "dropped_areas": sorted(
            a for a, ss in area_scholars.items() if len(ss) < min_scholars
        ),
        "reason_counts": reason_counts,
        "area_counts": area_counts,
        "output": str(output_csv),
    }
    return summary


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Classify publications into research areas.")
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--bags", type=Path, default=DEFAULT_BAGS)
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    args = parser.parse_args(argv)

    if not args.input.exists():
        print(f"Input CSV not found: {args.input}", file=sys.stderr)
        return 1

    summary = run(args.input, args.output, args.bags, args.config)
    print(
        f"Wrote {summary['output']}: "
        f"{summary['classified']}/{summary['total_rows']} classified "
        f"({100 * summary['coverage_all']:.1f}%)"
    )
    print(f"Kept areas: {len(summary['kept_areas'])}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
