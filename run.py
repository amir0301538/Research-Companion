"""Run publication research-area classification over the full CSV."""

from __future__ import annotations

import argparse
import csv
import json
import os
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional

from classifier import classify, compute_kept_areas_from_rows, normalize_scholar_areas

ROOT = Path(__file__).resolve().parent
DEFAULT_OUTPUT = ROOT / "output" / "classified.csv"
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_CONFIG = ROOT / "config.json"
DEFAULT_KEPT = ROOT / "kept_areas.json"


def _env_path(name: str, default: Optional[Path] = None) -> Optional[Path]:
    raw = os.environ.get(name)
    if raw:
        return Path(raw)
    return default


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


def is_venue_only_match(matched_words: List[str]) -> bool:
    """True when every matched keyword came from the venue (none from title)."""
    if not matched_words:
        return False
    return all(m.startswith("venue:") for m in matched_words)


def run(
    input_csv: Path,
    output_csv: Path,
    bags_path: Path,
    config_path: Path,
    kept_areas_path: Optional[Path] = None,
) -> Dict[str, Any]:
    bags = load_json(bags_path)
    config = load_json(config_path)
    min_scholars = int(config.get("min_scholars_per_area", 2))
    kept_out = kept_areas_path or DEFAULT_KEPT

    with input_csv.open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        fieldnames = list(reader.fieldnames or [])
        rows = list(reader)

    kept_areas, area_scholars, _ = compute_kept_areas_from_rows(rows, min_scholars, config.get("always_keep_areas", []))

    kept_payload = {
        "min_scholars_per_area": min_scholars,
        "kept_areas": kept_areas,
        "scholar_counts": {a: len(area_scholars[a]) for a in kept_areas},
        "dropped_areas": sorted(
            a for a, ss in area_scholars.items() if a not in kept_areas
        ),
    }
    kept_out.parent.mkdir(parents=True, exist_ok=True)
    kept_out.write_text(json.dumps(kept_payload, indent=2) + "\n", encoding="utf-8")

    out_fields = list(fieldnames)
    for col in ("PUBLICATION_RESEARCH_AREA", "MATCH_SCORE", "MATCHED_WORDS", "REASON"):
        if col not in out_fields:
            out_fields.append(col)

    classified = 0
    venue_only = 0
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
                if is_venue_only_match(result["matched_words"]):
                    venue_only += 1

    summary = {
        "total_rows": len(rows),
        "classified": classified,
        "coverage_all": classified / len(rows) if rows else 0.0,
        "venue_only_classified": venue_only,
        "kept_areas": kept_areas,
        "kept_area_scholar_counts": {a: len(area_scholars[a]) for a in kept_areas},
        "dropped_areas": kept_payload["dropped_areas"],
        "reason_counts": reason_counts,
        "area_counts": area_counts,
        "output": str(output_csv),
        "kept_areas_path": str(kept_out),
    }
    return summary


def main(argv: List[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Classify publications into research areas.")
    parser.add_argument(
        "--input",
        type=Path,
        default=_env_path("FULL_DATA_CSV"),
        help="Full publications CSV (or set FULL_DATA_CSV)",
    )
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--bags", type=Path, default=_env_path("BAGS_JSON", DEFAULT_BAGS))
    parser.add_argument("--config", type=Path, default=_env_path("CONFIG_JSON", DEFAULT_CONFIG))
    parser.add_argument(
        "--kept-areas",
        type=Path,
        default=_env_path("KEPT_AREAS_JSON", DEFAULT_KEPT),
        help="Where to write kept_areas.json for the API",
    )
    args = parser.parse_args(argv)

    if args.input is None:
        print(
            "Input CSV required: pass --input or set FULL_DATA_CSV",
            file=sys.stderr,
        )
        return 1
    if not args.input.exists():
        print(f"Input CSV not found: {args.input}", file=sys.stderr)
        return 1

    summary = run(
        args.input,
        args.output,
        args.bags,
        args.config,
        kept_areas_path=args.kept_areas,
    )
    print(
        f"Wrote {summary['output']}: "
        f"{summary['classified']}/{summary['total_rows']} classified "
        f"({100 * summary['coverage_all']:.1f}%)"
    )
    print(f"Kept areas ({len(summary['kept_areas'])}) → {summary['kept_areas_path']}")
    print(f"Venue-only matches: {summary['venue_only_classified']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
