"""Evaluate classifier against hand-labelled CSV; write output/report.md."""

from __future__ import annotations

import argparse
import csv
import json
import random
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

from classifier import (
    classify,
    compute_kept_areas_from_rows,
    normalize_scholar_areas,
    stem_tokens,
    tokenize,
)
from run import classify_row, load_json

ROOT = Path(__file__).resolve().parent
DEFAULT_FULL = Path(r"D:\nlp\Full data.csv")
DEFAULT_LABELS = Path(r"D:\nlp\labels_dev_100.csv")
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_CONFIG = ROOT / "config.json"
DEFAULT_REPORT = ROOT / "output" / "report.md"
DEFAULT_CLASSIFIED = ROOT / "output" / "classified.csv"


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
            # Fall back to label fields alone
            areas = [
                a.strip()
                for a in (lab.get("SCHOLAR_KEPT_AREAS") or "").split("|")
                if a.strip()
            ]
            title = lab.get("PUBLICATION_TITLE", "")
            venue = lab.get("PUBLICATION_VENUE", "")
            # scholar_areas for classify should be the scholar's areas; labels
            # only give kept areas — use those as the candidate set.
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
            # Predicting anything on an Unclassified row is wrong (already handled
            # because true_set is empty).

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


def frequent_nomatch_words(classified_rows: List[Dict[str, str]], top_n: int = 40) -> List[Tuple[str, int]]:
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


def write_report(
    path: Path,
    *,
    eval_stats: Dict[str, Any],
    run_summary: Dict[str, Any],
    classified_rows: List[Dict[str, str]],
    area_scholars: Dict[str, Set[str]],
    kept_areas: List[str],
    dropped_areas: List[str],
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
        r for r in classified_rows if r.get("PUBLICATION_RESEARCH_AREA") not in ("", "Unclassified")
    ]
    rng = random.Random(seed)
    sample = classified_examples[:]
    rng.shuffle(sample)
    sample = sample[:30]

    lines: List[str] = []
    lines.append("# Publication classification report")
    lines.append("")
    lines.append("## Targets")
    lines.append("")
    lines.append(
        f"- **In-scope coverage** (labelled rows with TRUE_AREA ≠ Unclassified that receive a label): "
        f"{eval_stats['in_scope_labelled']}/{eval_stats['in_scope']} = "
        f"**{100 * eval_stats['in_scope_coverage']:.1f}%** (target ≥ 60%)"
    )
    lines.append(
        f"- **Accuracy** (prediction ∈ TRUE_AREA among rows the classifier labels): "
        f"{eval_stats['pred_correct']}/{eval_stats['pred_labelled']} = "
        f"**{100 * eval_stats['accuracy']:.1f}%** (target ≥ 60%)"
    )
    lines.append(
        f"- **Coverage over all rows**: "
        f"{run_summary['classified']}/{run_summary['total_rows']} = "
        f"**{100 * run_summary['coverage_all']:.1f}%**"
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
    lines.append("Scholars under 20% classified are flagged (possible wrong Google Scholar profile data).")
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

    path.write_text("\n".join(lines), encoding="utf-8")


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(description="Evaluate publication classifier.")
    parser.add_argument("--labels", type=Path, default=DEFAULT_LABELS)
    parser.add_argument("--full", type=Path, default=DEFAULT_FULL)
    parser.add_argument("--bags", type=Path, default=DEFAULT_BAGS)
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    parser.add_argument("--classified", type=Path, default=DEFAULT_CLASSIFIED)
    parser.add_argument("--report", type=Path, default=DEFAULT_REPORT)
    parser.add_argument("--skip-run", action="store_true", help="Reuse existing classified.csv")
    args = parser.parse_args(argv)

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

        run_summary = run_pipeline(args.full, args.classified, args.bags, args.config)
    else:
        run_summary = {
            "total_rows": len(full_rows),
            "classified": 0,
            "coverage_all": 0.0,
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
        }

    with args.labels.open(encoding="utf-8-sig", newline="") as f:
        labels = list(csv.DictReader(f))

    eval_stats = evaluate_labels(
        labels,
        full_by_key,
        bags=bags,
        kept_areas=kept_areas,
        config=config,
    )

    write_report(
        args.report,
        eval_stats=eval_stats,
        run_summary=run_summary,
        classified_rows=classified_rows,
        area_scholars=area_scholars,
        kept_areas=kept_areas,
        dropped_areas=dropped,
    )

    print(
        f"In-scope coverage: {100 * eval_stats['in_scope_coverage']:.1f}% "
        f"({eval_stats['in_scope_labelled']}/{eval_stats['in_scope']})"
    )
    print(
        f"Accuracy: {100 * eval_stats['accuracy']:.1f}% "
        f"({eval_stats['pred_correct']}/{eval_stats['pred_labelled']})"
    )
    print(
        f"All-row coverage: {100 * run_summary['coverage_all']:.1f}% "
        f"({run_summary['classified']}/{run_summary['total_rows']})"
    )
    print(f"Report: {args.report}")

    ok = eval_stats["in_scope_coverage"] >= 0.60 and eval_stats["accuracy"] >= 0.60
    return 0 if ok else 2


if __name__ == "__main__":
    raise SystemExit(main())
