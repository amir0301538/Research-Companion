"""Master pipeline: suggest missing scholar areas → generate bags → classify.

Orchestrates existing modules without changing classifier core logic or
overwriting bags_of_words.json.

    python pipeline.py --final-dir "D:\\nlp\\Final Data"

Typical outputs
---------------
- output/pipeline_suggestions.json
- output/pipeline_bags.json
- output/pipeline_scholar_areas.csv
- output/pipeline_classified.csv
- output/pipeline_report.md
"""

from __future__ import annotations

import argparse
import csv
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Dict, List, Optional, Sequence, Set, Tuple

from classifier import classify, normalize_scholar_areas
from prepare_new_data import load_final_tables, normalize_name_list
from run import load_json
from suggest_scholar_areas import run_suggestion

ROOT = Path(__file__).resolve().parent
DEFAULT_FINAL = Path(r"D:\nlp\Final Data")
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_CONFIG = ROOT / "config.json"
DEFAULT_MODEL = ROOT / "models" / "flan-t5-large"
DEFAULT_OUT_DIR = ROOT / "output"

MIN_AREAS_DEFAULT = 4


def write_json(path: Path, payload: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def scholar_needs_enrichment(
    normalized_areas: Sequence[str],
    bags: Dict[str, List[str]],
    *,
    min_areas: int,
) -> bool:
    """True when scholar has too few areas or some areas lack bags."""
    if len(normalized_areas) < min_areas:
        return True
    for a in normalized_areas:
        if a not in bags:
            return True
    return False


def build_working_bags(
    base_bags: Dict[str, List[str]],
    pipeline_bags: Dict[str, List[str]],
) -> Dict[str, List[str]]:
    """Merge production bags with newly generated ones (production file untouched)."""
    out = {k: list(v) for k, v in base_bags.items()}
    for k, v in pipeline_bags.items():
        if k not in out:
            out[k] = list(v)
    return out


def process_scholars(
    tables: Dict[str, Any],
    bags: Dict[str, List[str]],
    *,
    generator,
    min_areas: int,
    max_suggest: int,
    evidence_only: bool,
    max_scholars: Optional[int],
    generate_bags: bool,
) -> Tuple[Dict[str, Any], Dict[str, List[str]], Dict[str, List[str]]]:
    """Suggest areas / bags for scholars that need enrichment.

    Returns (suggestions_payload, pipeline_bags, scholar_id -> final area list).
    """
    scholars = tables["scholars"]
    pubs = tables["pubs"]
    links = tables["links"]
    sra_raw = tables["sra_raw"]

    # Precompute titles per scholar once
    titles_by_scholar: Dict[str, List[str]] = defaultdict(list)
    for link in links:
        pub = pubs.get(link["publication_id"])
        if pub and pub.get("title"):
            titles_by_scholar[link["scholar_id"]].append(pub["title"])

    suggestions: Dict[str, Any] = {}
    pipeline_bags: Dict[str, List[str]] = {}
    final_areas: Dict[str, List[str]] = {}
    skipped = 0
    processed = 0

    scholar_ids = sorted(scholars.keys(), key=lambda s: int(s) if str(s).isdigit() else str(s))
    if max_scholars is not None:
        scholar_ids = scholar_ids[: max(0, max_scholars)]

    working_bags = dict(bags)

    for sid in scholar_ids:
        name = scholars[sid].get("scholar_name") or scholars[sid].get("name") or sid
        raw_areas = list(sra_raw.get(sid, []))
        normalized = normalize_name_list(raw_areas)
        titles = titles_by_scholar.get(sid, [])

        if not scholar_needs_enrichment(normalized, working_bags, min_areas=min_areas):
            final_areas[sid] = list(normalized)
            skipped += 1
            continue

        print(
            f"[{processed + skipped + 1}/{len(scholar_ids)}] "
            f"Enriching {name} ({sid}): {len(normalized)} areas, {len(titles)} titles"
        )
        result = run_suggestion(
            scholar_name=name,
            raw_areas=raw_areas,
            titles=titles,
            bags=working_bags,
            generator=generator,
            max_suggest=max_suggest,
            generate_bags=generate_bags,
            skip_model_suggest=evidence_only or generator is None,
        )
        suggested = list(result.get("suggested_areas") or [])
        new_bags = dict(result.get("generated_bags") or {})

        # Merge new bags into working set for subsequent scholars / classify
        for area, bag in new_bags.items():
            if area not in working_bags:
                working_bags[area] = list(bag)
                pipeline_bags[area] = list(bag)

        # Also generate bags for current areas missing from bags
        missing_current = [a for a in normalized if a not in working_bags]
        if generate_bags and missing_current and generator is not None:
            for area in missing_current:
                print(f"  Generating bag for existing area without keywords: {area}")
                bag, _raw = generator.generate_bag(area, min_size=25, max_size=30)
                working_bags[area] = bag
                pipeline_bags[area] = bag

        merged_areas: List[str] = []
        seen: Set[str] = set()
        for a in list(normalized) + suggested:
            if a and a not in seen:
                seen.add(a)
                merged_areas.append(a)
        final_areas[sid] = merged_areas
        suggestions[sid] = {
            "scholar_id": sid,
            "scholar_name": name,
            "raw_areas": raw_areas,
            "normalized_before": normalized,
            "suggested_areas": suggested,
            "areas_after": merged_areas,
            "justifications": result.get("justifications") or {},
            "titles": len(titles),
        }
        processed += 1

    # Scholars not in loop (if max_scholars truncated) keep original areas
    for sid in scholars:
        if sid not in final_areas:
            final_areas[sid] = normalize_name_list(list(sra_raw.get(sid, [])))

    payload = {
        "scholars_total": len(scholars),
        "scholars_considered": len(scholar_ids),
        "scholars_enriched": processed,
        "scholars_skipped": skipped,
        "min_areas": min_areas,
        "evidence_only": evidence_only or generator is None,
        "suggestions": suggestions,
    }
    return payload, pipeline_bags, final_areas


def build_classification_rows(
    tables: Dict[str, Any],
    final_areas: Dict[str, List[str]],
) -> List[Dict[str, str]]:
    """Flatten Final Data into classifier rows using updated scholar areas."""
    scholars = tables["scholars"]
    pubs = tables["pubs"]
    links = tables["links"]
    rows: List[Dict[str, str]] = []
    # One row per author-publication link (same as prepare_new_data)
    for link in links:
        sid = link["scholar_id"]
        pub = pubs.get(link["publication_id"])
        if not pub:
            continue
        scholar = scholars.get(sid, {})
        areas = final_areas.get(sid) or normalize_name_list(
            list(tables["sra_raw"].get(sid, []))
        )
        rows.append(
            {
                "SCHOLAR_ID": sid,
                "SCHOLAR_NAME": scholar.get("scholar_name")
                or scholar.get("name")
                or sid,
                "SCHOLAR_RESEARCH_AREAS": " | ".join(areas),
                "PUBLICATION_ID": link["publication_id"],
                "PUBLICATION_TITLE": pub.get("title") or "",
                "PUBLICATION_VENUE": pub.get("venue") or pub.get("publication_venue") or "",
                "PUBLICATION_YEAR": pub.get("publication_year")
                or pub.get("year")
                or "",
            }
        )
    return rows


def classify_all(
    rows: List[Dict[str, str]],
    bags: Dict[str, List[str]],
    config: Dict[str, Any],
    output_csv: Path,
) -> Dict[str, Any]:
    kept_areas = list(bags.keys())
    fieldnames = list(rows[0].keys()) if rows else []
    for col in ("PUBLICATION_RESEARCH_AREA", "MATCH_SCORE", "MATCHED_WORDS", "REASON"):
        if col not in fieldnames:
            fieldnames.append(col)

    reason_counts: Counter[str] = Counter()
    area_counts: Counter[str] = Counter()
    classified = 0

    output_csv.parent.mkdir(parents=True, exist_ok=True)
    with output_csv.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
        writer.writeheader()
        for row in rows:
            areas = normalize_scholar_areas(row.get("SCHOLAR_RESEARCH_AREAS", ""))
            result = classify(
                row.get("PUBLICATION_TITLE", ""),
                None,  # title-only; venue_weight_factor is 0 in config
                areas,
                bags=bags,
                kept_areas=kept_areas,
                config=config,
            )
            out = dict(row)
            out["PUBLICATION_RESEARCH_AREA"] = result["area"]
            out["MATCH_SCORE"] = result["score"]
            out["MATCHED_WORDS"] = " | ".join(result["matched_words"])
            out["REASON"] = result["reason"]
            writer.writerow(out)
            reason_counts[result["reason"]] += 1
            if result["area"] != "Unclassified":
                classified += 1
                area_counts[result["area"]] += 1

    total = len(rows)
    return {
        "total_rows": total,
        "classified": classified,
        "coverage": round(classified / total, 4) if total else 0.0,
        "reason_counts": dict(reason_counts),
        "area_counts": dict(area_counts.most_common()),
        "output": str(output_csv),
    }


def write_scholar_areas_csv(
    path: Path,
    final_areas: Dict[str, List[str]],
    scholars: Dict[str, Dict[str, str]],
) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(
            f,
            fieldnames=["scholar_id", "scholar_name", "research_areas"],
        )
        w.writeheader()
        for sid, areas in sorted(final_areas.items(), key=lambda x: str(x[0])):
            name = scholars.get(sid, {}).get("scholar_name") or sid
            w.writerow(
                {
                    "scholar_id": sid,
                    "scholar_name": name,
                    "research_areas": " | ".join(areas),
                }
            )


def write_report(
    path: Path,
    *,
    suggestions: Dict[str, Any],
    pipeline_bags: Dict[str, List[str]],
    classify_summary: Dict[str, Any],
    final_dir: Path,
) -> None:
    enriched = suggestions.get("suggestions") or {}
    areas_added = Counter()
    for meta in enriched.values():
        for a in meta.get("suggested_areas") or []:
            areas_added[a] += 1

    lines = [
        "# Pipeline report",
        "",
        f"**Final Data:** `{final_dir}`",
        f"**Scholars considered:** {suggestions.get('scholars_considered')}",
        f"**Enriched:** {suggestions.get('scholars_enriched')}",
        f"**Skipped (enough areas + bags):** {suggestions.get('scholars_skipped')}",
        f"**Evidence-only suggestions:** {suggestions.get('evidence_only')}",
        "",
        "## Classification",
        "",
        f"- Rows: {classify_summary.get('total_rows')}",
        f"- Classified: {classify_summary.get('classified')}",
        f"- **Coverage:** {100 * float(classify_summary.get('coverage') or 0):.1f}%",
        "",
        "### Reason counts",
        "",
    ]
    for k, v in (classify_summary.get("reason_counts") or {}).items():
        lines.append(f"- {k}: {v}")
    lines += ["", "### Top assigned areas", "", "| Area | Count |", "|------|------:|"]
    for a, c in list((classify_summary.get("area_counts") or {}).items())[:15]:
        lines.append(f"| {a} | {c} |")
    lines += ["", "## Areas added (suggestion frequency)", ""]
    if not areas_added:
        lines.append("_No areas suggested._")
    else:
        for a, c in areas_added.most_common():
            lines.append(f"- `{a}`: suggested for {c} scholar(s)")
    lines += [
        "",
        f"## New bags generated: {len(pipeline_bags)}",
        "",
    ]
    for a, bag in sorted(pipeline_bags.items()):
        lines.append(f"- `{a}` ({len(bag)}): {', '.join(bag[:8])} …")
    lines += [
        "",
        "## Outputs",
        "",
        "- `output/pipeline_suggestions.json`",
        "- `output/pipeline_bags.json`",
        "- `output/pipeline_scholar_areas.csv`",
        "- `output/pipeline_classified.csv`",
        "- `output/pipeline_report.md`",
        "",
        "Production `bags_of_words.json` was not modified.",
        "",
    ]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines), encoding="utf-8")


def parse_args(argv: Optional[Sequence[str]] = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Full Research Companion pipeline: suggest → bags → classify"
    )
    p.add_argument("--final-dir", type=Path, default=DEFAULT_FINAL)
    p.add_argument("--bags", type=Path, default=DEFAULT_BAGS)
    p.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    p.add_argument("--model", type=Path, default=DEFAULT_MODEL)
    p.add_argument("--out-dir", type=Path, default=DEFAULT_OUT_DIR)
    p.add_argument(
        "--min-areas",
        type=int,
        default=MIN_AREAS_DEFAULT,
        help="Skip scholars who already have at least this many areas (all with bags)",
    )
    p.add_argument("--max-suggest", type=int, default=4)
    p.add_argument(
        "--max-scholars",
        type=int,
        default=None,
        help="Optional cap for testing (process first N scholar ids)",
    )
    p.add_argument(
        "--evidence-only",
        action="store_true",
        help="Skip HF for area suggestion (title-evidence shortlist only); still can use HF for bags",
    )
    p.add_argument(
        "--no-hf-bags",
        action="store_true",
        help="Do not generate keyword bags with the HF model",
    )
    p.add_argument(
        "--skip-classify",
        action="store_true",
        help="Only run suggestion/bags stages",
    )
    p.add_argument(
        "--device",
        type=str,
        default=None,
        help="cpu or cuda for flan-t5-large",
    )
    return p.parse_args(list(argv) if argv is not None else None)


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = parse_args(argv)
    if not args.final_dir.exists():
        print(f"Final Data not found: {args.final_dir}", file=sys.stderr)
        return 1
    if not args.bags.exists() or not args.config.exists():
        print("bags_of_words.json / config.json required", file=sys.stderr)
        return 1

    bags = load_json(args.bags)
    config = load_json(args.config)
    # Ensure title-only behavior
    config = dict(config)
    config["venue_weight_factor"] = 0.0

    print(f"Loading Final Data from {args.final_dir} …")
    tables = load_final_tables(args.final_dir)
    print(
        f"Scholars={len(tables['scholars'])} pubs={len(tables['pubs'])} "
        f"links={len(tables['links'])}"
    )

    generator = None
    want_model_suggest = not args.evidence_only
    want_hf_bags = not args.no_hf_bags
    if (want_model_suggest or want_hf_bags) and args.model.exists():
        from generate_bags_hf import FlanT5BagGenerator

        generator = FlanT5BagGenerator(
            args.model,
            device=args.device,
            max_new_tokens=96,
        )
    elif want_model_suggest and not args.model.exists():
        print(
            f"WARNING: model not found at {args.model}; "
            "falling back to --evidence-only suggestions.",
            file=sys.stderr,
        )
        args.evidence_only = True

    suggestions, pipeline_bags, final_areas = process_scholars(
        tables,
        bags,
        generator=generator,
        min_areas=args.min_areas,
        max_suggest=args.max_suggest,
        evidence_only=args.evidence_only,
        max_scholars=args.max_scholars,
        generate_bags=not args.no_hf_bags and generator is not None,
    )

    out_dir = args.out_dir
    write_json(out_dir / "pipeline_suggestions.json", suggestions)
    write_json(out_dir / "pipeline_bags.json", pipeline_bags)
    write_scholar_areas_csv(
        out_dir / "pipeline_scholar_areas.csv",
        final_areas,
        tables["scholars"],
    )
    print(
        f"Suggestions → {out_dir / 'pipeline_suggestions.json'} "
        f"(enriched {suggestions['scholars_enriched']}, "
        f"new bags {len(pipeline_bags)})"
    )

    classify_summary: Dict[str, Any] = {
        "total_rows": 0,
        "classified": 0,
        "coverage": 0.0,
        "reason_counts": {},
        "area_counts": {},
        "output": "",
        "skipped": True,
    }
    if not args.skip_classify:
        working_bags = build_working_bags(bags, pipeline_bags)
        rows = build_classification_rows(tables, final_areas)
        print(f"Classifying {len(rows)} publication rows (title-only) …")
        classify_summary = classify_all(
            rows,
            working_bags,
            config,
            out_dir / "pipeline_classified.csv",
        )
        classify_summary["skipped"] = False
        print(
            f"Classified {classify_summary['classified']}/{classify_summary['total_rows']} "
            f"({100 * classify_summary['coverage']:.1f}%) → "
            f"{out_dir / 'pipeline_classified.csv'}"
        )

    write_report(
        out_dir / "pipeline_report.md",
        suggestions=suggestions,
        pipeline_bags=pipeline_bags,
        classify_summary=classify_summary,
        final_dir=args.final_dir,
    )
    print(f"Report → {out_dir / 'pipeline_report.md'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
