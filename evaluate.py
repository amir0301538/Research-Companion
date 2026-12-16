"""Evaluate classifier against hand-labelled CSV; write output/report.md."""

from __future__ import annotations

import argparse
import csv
import json
import os
import random
import sys
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

from classifier import classify, compute_kept_areas_from_rows, tokenize
from run import classify_row, is_venue_only_match, load_json

ROOT = Path(__file__).resolve().parent
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_CONFIG = ROOT / "config.json"
DEFAULT_REPORT = ROOT / "output" / "report.md"
DEFAULT_CLASSIFIED = ROOT / "output" / "classified.csv"
DEFAULT_SPOT_CHECK = ROOT / "output" / "spot_check.csv"
DEFAULT_BEFORE = ROOT / "output" / "before_metrics.json"
DEFAULT_KEPT = ROOT / "kept_areas.json"


def _env_path(name: str, default: Optional[Path] = None) -> Optional[Path]:
    raw = os.environ.get(name)
    if raw:
        return Path(raw)
    return default


def parse_true_areas(raw: str) -> Set[str]:
    raw = (raw or "").strip()
    if not raw or raw.lower() == "unclassified":
        return set()
    return {p.strip().lower() for p in raw.split("|") if p.strip()}


def join_key(scholar_id: str, pub_id: str, title: str) -> Tuple[str, str, str]:
    return (str(scholar_id), str(pub_id), (title or "").strip())


def evaluate_labels(
    labels: List[Dict[str, str]],
    full_by_key: Dict[Tuple[str, str, str], Dict[str, str]],
    *,
    bags: Dict[str, List[str]],
    kept_areas: List[str],
    config: Dict[str, Any],
) -> Dict[str, Any]:
    results = []
    in_scope = 0
    in_scope_labelled = 0
    pred_labelled = 0
    pred_correct = 0

    for lab in labels:
        key = join_key(lab["SCHOLAR_ID"], lab["PUBLICATION_ID"], lab["PUBLICATION_TITLE"])
        row = full_by_key.get(key)
        if row is None:
            areas = [
                a.strip()
                for a in (lab.get("SCHOLAR_KEPT_AREAS") or "").split("|")
                if a.strip()
            ]
            title = lab.get("PUBLICATION_TITLE", "")
            venue = lab.get("PUBLICATION_VENUE", "")
            result = classify(
                title,
                venue,
                areas,
                bags=bags,
                kept_areas=kept_areas,
                config=config,
            )
            scholar_areas_raw = " | ".join(areas)
        else:
            result = classify_row(row, bags=bags, kept_areas=kept_areas, config=config)
            scholar_areas_raw = row.get("SCHOLAR_RESEARCH_AREAS", "")
            title = row.get("PUBLICATION_TITLE", "")
            venue = row.get("PUBLICATION_VENUE", "")

        true_raw = lab.get("TRUE_AREA", "")
        true_set = parse_true_areas(true_raw)
        pred = result["area"]
        is_unclassified_truth = true_raw.strip().lower() == "unclassified" or not true_set

        if not is_unclassified_truth:
            in_scope += 1
            if pred != "Unclassified":
                in_scope_labelled += 1

        if pred != "Unclassified":
            pred_labelled += 1
            if pred.lower() in true_set:
                pred_correct += 1

        results.append(
            {
                "sample_id": lab.get("SAMPLE_ID"),
                "title": title,
                "venue": venue,
                "true_area": true_raw,
                "pred_area": pred,
                "score": result["score"],
                "matched_words": result["matched_words"],
                "reason": result["reason"],
                "scholar_areas": scholar_areas_raw,
                "correct": (pred.lower() in true_set) if pred != "Unclassified" else False,
            }
        )

    in_scope_coverage = in_scope_labelled / in_scope if in_scope else 0.0
    accuracy = pred_correct / pred_labelled if pred_labelled else 0.0

    return {
        "n_labels": len(labels),
        "in_scope": in_scope,
        "in_scope_labelled": in_scope_labelled,
        "in_scope_coverage": in_scope_coverage,
        "pred_labelled": pred_labelled,
        "pred_correct": pred_correct,
        "accuracy": accuracy,
        "results": results,
    }


def scholar_stats(classified_rows: List[Dict[str, str]]) -> List[Dict[str, Any]]:
    by_scholar: Dict[str, Dict[str, Any]] = {}
    for row in classified_rows:
        sid = row["SCHOLAR_ID"]
        if sid not in by_scholar:
            by_scholar[sid] = {
                "scholar_id": sid,
                "scholar_name": row.get("SCHOLAR_NAME", ""),
                "total": 0,
                "classified": 0,
            }
        by_scholar[sid]["total"] += 1
        if row.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified"):
            by_scholar[sid]["classified"] += 1
    out = []
    for s in by_scholar.values():
        pct = 100.0 * s["classified"] / s["total"] if s["total"] else 0.0
        s["pct_classified"] = pct
        s["flag_low"] = pct < 20.0
        out.append(s)
    out.sort(key=lambda x: x["pct_classified"])
    return out


def frequent_nomatch_words(
    classified_rows: List[Dict[str, str]], top_n: int = 40
) -> List[Tuple[str, int]]:
    stop = {
        "the", "a", "an", "of", "and", "in", "on", "for", "to", "with", "from",
        "by", "using", "based", "study", "review", "case", "new", "novel",
        "among", "between", "its", "their", "into", "over", "under", "via",
        "as", "at", "or", "is", "are", "be", "this", "that", "these", "those",
        "pakistan", "pakistani", "patients", "patient", "effect", "effects",
        "role", "impact", "comparison", "comparative", "analysis", "approach",
        "system", "systems", "model", "models", "method", "methods", "data",
    }
    counter: Counter = Counter()
    for row in classified_rows:
        if row.get("REASON") != "NO_MATCH":
            continue
        for tok in tokenize(row.get("PUBLICATION_TITLE", "")):
            if tok in stop or len(tok) < 3 or tok.isdigit():
                continue
            counter[tok] += 1
    return counter.most_common(top_n)


def count_venue_only(classified_rows: List[Dict[str, str]]) -> int:
    n = 0
    for row in classified_rows:
        if row.get("PUBLICATION_RESEARCH_AREA") in ("", "Unclassified"):
            continue
        words = [w.strip() for w in (row.get("MATCHED_WORDS") or "").split("|") if w.strip()]
        if is_venue_only_match(words):
            n += 1
    return n


def write_spot_check(
    path: Path,
    classified_rows: List[Dict[str, str]],
    seed: int = 42,
    n: int = 50,
) -> None:
    classified = [
        r
        for r in classified_rows
        if r.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified")
    ]
    rng = random.Random(seed)
    sample = classified[:]
    rng.shuffle(sample)
    sample = sample[:n]
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "PUBLICATION_TITLE",
                "PUBLICATION_VENUE",
                "PUBLICATION_RESEARCH_AREA",
                "MATCHED_WORDS",
                "CORRECT",
            ],
        )
        writer.writeheader()
        for row in sample:
            writer.writerow(
                {
                    "PUBLICATION_TITLE": row.get("PUBLICATION_TITLE", ""),
                    "PUBLICATION_VENUE": row.get("PUBLICATION_VENUE", ""),
                    "PUBLICATION_RESEARCH_AREA": row.get("PUBLICATION_RESEARCH_AREA", ""),
                    "MATCHED_WORDS": row.get("MATCHED_WORDS", ""),
                    "CORRECT": "",
                }
            )


def write_report(
    path: Path,
    *,
    eval_stats: Dict[str, Any],
    run_summary: Dict[str, Any],
    classified_rows: List[Dict[str, str]],
    area_scholars: Dict[str, Set[str]],
    kept_areas: List[str],
    dropped_areas: List[str],
    before: Optional[Dict[str, Any]] = None,
    venue_only: int = 0,
    seed: int = 42,
) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    scholars = scholar_stats(classified_rows)
    reason_counts = Counter(r.get("REASON", "") for r in classified_rows)
    area_counts = Counter(
        r["PUBLICATION_RESEARCH_AREA"]
        for r in classified_rows
        if r.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified")
    )
    nomatch_words = frequent_nomatch_words(classified_rows)

    classified_examples = [
        r
        for r in classified_rows
        if r.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified")
    ]
    rng = random.Random(seed)
    sample = classified_examples[:]
    rng.shuffle(sample)
    sample = sample[:30]

    lines: List[str] = []
    lines.append("# Publication classification report")
    lines.append("")
    lines.append("## Before / after (phase 2 de-overfit)")
    lines.append("")
    if before:
        lines.append("| Metric | Before | After |")
        lines.append("|---|---:|---:|")
        lines.append(
            f"| Coverage over all rows | "
            f"{100 * before.get('all_coverage', 0):.1f}% "
            f"({before.get('all_classified')}/{before.get('all_total')}) | "
            f"{100 * run_summary['coverage_all']:.1f}% "
            f"({run_summary['classified']}/{run_summary['total_rows']}) |"
        )
        lines.append(
            f"| Dev set in-scope coverage (used for tuning) | "
            f"{100 * before.get('dev_in_scope_coverage', 0):.1f}% "
            f"({before.get('dev_in_scope_labelled')}/{before.get('dev_in_scope')}) | "
            f"{100 * eval_stats['in_scope_coverage']:.1f}% "
            f"({eval_stats['in_scope_labelled']}/{eval_stats['in_scope']}) |"
        )
        lines.append(
            f"| Dev set accuracy (used for tuning) | "
            f"{100 * before.get('dev_accuracy', 0):.1f}% "
            f"({before.get('dev_pred_correct')}/{before.get('dev_pred_labelled')}) | "
            f"{100 * eval_stats['accuracy']:.1f}% "
            f"({eval_stats['pred_correct']}/{eval_stats['pred_labelled']}) |"
        )
    else:
        lines.append("_Before metrics file not found; after numbers only below._")
    lines.append("")
    lines.append("## Dev set (used for tuning)")
    lines.append("")
    lines.append(
        f"- **In-scope coverage**: "
        f"{eval_stats['in_scope_labelled']}/{eval_stats['in_scope']} = "
        f"**{100 * eval_stats['in_scope_coverage']:.1f}%** (target ≥ 60%)"
    )
    lines.append(
        f"- **Accuracy**: "
        f"{eval_stats['pred_correct']}/{eval_stats['pred_labelled']} = "
        f"**{100 * eval_stats['accuracy']:.1f}%** (target ≥ 60%)"
    )
    lines.append("")
    lines.append("## Full corpus")
    lines.append("")
    lines.append(
        f"- **Coverage over all rows**: "
        f"{run_summary['classified']}/{run_summary['total_rows']} = "
        f"**{100 * run_summary['coverage_all']:.1f}%**"
    )
    lines.append(
        f"- **Venue-only matches** (classified from venue keywords with no title hit): "
        f"**{venue_only}**"
    )
    lines.append("")
    lines.append("## Kept and dropped areas")
    lines.append("")
    lines.append(f"Kept areas ({len(kept_areas)}, ≥2 scholars):")
    for a in kept_areas:
        lines.append(f"- {a} ({len(area_scholars[a])} scholars)")
    lines.append("")
    lines.append(f"Dropped areas ({len(dropped_areas)}):")
    for a in dropped_areas:
        n = len(area_scholars.get(a, []))
        lines.append(f"- {a} ({n} scholar{'s' if n != 1 else ''})")
    lines.append("")
    lines.append("## Counts per predicted area")
    lines.append("")
    for area, n in area_counts.most_common():
        lines.append(f"- {area}: {n}")
    lines.append("")
    lines.append("## Counts per REASON")
    lines.append("")
    for reason, n in reason_counts.most_common():
        lines.append(f"- {reason}: {n}")
    lines.append("")
    lines.append("## Per-scholar classification rate")
    lines.append("")
    lines.append(
        "Scholars under 20% classified are flagged (possible wrong Google Scholar profile data)."
    )
    lines.append("")
    lines.append("| Scholar | Total | Classified | % | Flag |")
    lines.append("|---|---:|---:|---:|---|")
    for s in scholars:
        flag = "LOW" if s["flag_low"] else ""
        lines.append(
            f"| {s['scholar_name']} ({s['scholar_id']}) | {s['total']} | "
            f"{s['classified']} | {s['pct_classified']:.1f}% | {flag} |"
        )
    lines.append("")
    lines.append("## Frequent words in NO_MATCH titles")
    lines.append("")
    lines.append(", ".join(f"{w} ({c})" for w, c in nomatch_words))
    lines.append("")
    lines.append("## 30 random classified examples")
    lines.append("")
    for i, row in enumerate(sample, 1):
        lines.append(
            f"{i}. **{row['PUBLICATION_RESEARCH_AREA']}** "
            f"(score={row.get('MATCH_SCORE')}, matches={row.get('MATCHED_WORDS')}) — "
            f"{row.get('PUBLICATION_TITLE', '')[:140]}"
        )
    lines.append("")
    lines.append(
        "See also `output/spot_check.csv` (50 random classified rows, fixed seed, empty CORRECT column)."
    )
    lines.append("")

    path.write_text("\n".join(lines), encoding="utf-8")


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Evaluate publication classifier.")
    parser.add_argument(
        "--labels",
        type=Path,
        default=_env_path("LABELS_CSV"),
        help="Dev labels CSV (or set LABELS_CSV)",
    )
    parser.add_argument(
        "--full",
        type=Path,
        default=_env_path("FULL_DATA_CSV"),
        help="Full data CSV (or set FULL_DATA_CSV)",
    )
    parser.add_argument("--bags", type=Path, default=_env_path("BAGS_JSON", DEFAULT_BAGS))
    parser.add_argument("--config", type=Path, default=_env_path("CONFIG_JSON", DEFAULT_CONFIG))
    parser.add_argument("--classified", type=Path, default=DEFAULT_CLASSIFIED)
    parser.add_argument("--report", type=Path, default=DEFAULT_REPORT)
    parser.add_argument("--spot-check", type=Path, default=DEFAULT_SPOT_CHECK)
    parser.add_argument("--before-metrics", type=Path, default=DEFAULT_BEFORE)
    parser.add_argument(
        "--kept-areas",
        type=Path,
        default=_env_path("KEPT_AREAS_JSON", DEFAULT_KEPT),
    )
    parser.add_argument("--skip-run", action="store_true", help="Reuse existing classified.csv")
    args = parser.parse_args(argv)

    if args.full is None or args.labels is None:
        print(
            "Require --full/--labels or FULL_DATA_CSV/LABELS_CSV env vars",
            file=sys.stderr,
        )
        return 1
    if not args.full.exists():
        print(f"Full CSV not found: {args.full}", file=sys.stderr)
        return 1
    if not args.labels.exists():
        print(f"Labels CSV not found: {args.labels}", file=sys.stderr)
        return 1

    bags = load_json(args.bags)
    config = load_json(args.config)
    min_scholars = int(config.get("min_scholars_per_area", 2))

    with args.full.open(encoding="utf-8-sig", newline="") as f:
        full_rows = list(csv.DictReader(f))
    kept_areas, area_scholars, _ = compute_kept_areas_from_rows(full_rows, min_scholars)
    dropped = sorted(a for a in area_scholars if a not in set(kept_areas))

    full_by_key = {
        join_key(r["SCHOLAR_ID"], r["PUBLICATION_ID"], r["PUBLICATION_TITLE"]): r
        for r in full_rows
    }

    if not args.skip_run:
        from run import run as run_pipeline

        run_summary = run_pipeline(
            args.full,
            args.classified,
            args.bags,
            args.config,
            kept_areas_path=args.kept_areas,
        )
    else:
        run_summary = {
            "total_rows": len(full_rows),
            "classified": 0,
            "coverage_all": 0.0,
            "venue_only_classified": 0,
        }

    with args.classified.open(encoding="utf-8-sig", newline="") as f:
        classified_rows = list(csv.DictReader(f))
    if args.skip_run:
        n_cls = sum(
            1
            for r in classified_rows
            if r.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified")
        )
        run_summary = {
            "total_rows": len(classified_rows),
            "classified": n_cls,
            "coverage_all": n_cls / len(classified_rows) if classified_rows else 0.0,
            "venue_only_classified": count_venue_only(classified_rows),
        }

    venue_only = int(
        run_summary.get("venue_only_classified") or count_venue_only(classified_rows)
    )

    with args.labels.open(encoding="utf-8-sig", newline="") as f:
        labels = list(csv.DictReader(f))

    eval_stats = evaluate_labels(
        labels,
        full_by_key,
        bags=bags,
        kept_areas=kept_areas,
        config=config,
    )

    before = None
    if args.before_metrics.exists():
        before = load_json(args.before_metrics)

    write_spot_check(args.spot_check, classified_rows, seed=42, n=50)
    write_report(
        args.report,
        eval_stats=eval_stats,
        run_summary=run_summary,
        classified_rows=classified_rows,
        area_scholars=area_scholars,
        kept_areas=kept_areas,
        dropped_areas=dropped,
        before=before,
        venue_only=venue_only,
    )

    print(
        f"Dev set in-scope coverage: {100 * eval_stats['in_scope_coverage']:.1f}% "
        f"({eval_stats['in_scope_labelled']}/{eval_stats['in_scope']})"
    )
    print(
        f"Dev set accuracy: {100 * eval_stats['accuracy']:.1f}% "
        f"({eval_stats['pred_correct']}/{eval_stats['pred_labelled']})"
    )
    print(
        f"All-row coverage: {100 * run_summary['coverage_all']:.1f}% "
        f"({run_summary['classified']}/{run_summary['total_rows']})"
    )
    if before:
        print(
            f"Before → after all coverage: "
            f"{100 * before.get('all_coverage', 0):.1f}% → "
            f"{100 * run_summary['coverage_all']:.1f}%"
        )
        print(
            f"Before → after dev in-scope: "
            f"{100 * before.get('dev_in_scope_coverage', 0):.1f}% → "
            f"{100 * eval_stats['in_scope_coverage']:.1f}%"
        )
        print(
            f"Before → after dev accuracy: "
            f"{100 * before.get('dev_accuracy', 0):.1f}% → "
            f"{100 * eval_stats['accuracy']:.1f}%"
        )
    print(f"Venue-only classified: {venue_only}")
    print(f"Report: {args.report}")
    print(f"Spot check: {args.spot_check}")

    ok = eval_stats["in_scope_coverage"] >= 0.60 and eval_stats["accuracy"] >= 0.60
    return 0 if ok else 2


if __name__ == "__main__":
    raise SystemExit(main())
