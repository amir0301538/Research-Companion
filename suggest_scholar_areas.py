"""Suggest missing research areas for a scholar using local flan-t5-large.

Given current areas + publication titles:
  1) Sample/batch titles (context limits)
  2) Shortlist missing kept areas with strong title evidence
  3) Ask flan-t5-large to suggest only 0–4 additional areas
  4) Generate 25–30 keyword bags for accepted suggestions via generate_bags_hf

Does NOT modify the classifier or bags_of_words.json — review-only output.

Examples
--------
python suggest_scholar_areas.py --demo-ali-daud
python suggest_scholar_areas.py \\
  --areas "Agentic AI|Machine Learning|Time Series Forecasting" \\
  --titles-file titles.txt
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from collections import Counter
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Set, Tuple

from classifier import normalize_area, normalize_scholar_areas, stem_tokens, tokenize
from generate_bags_hf import (
    DEFAULT_MODEL,
    FlanT5BagGenerator,
    clean_keyword,
    parse_keywords,
)
from run import load_json

ROOT = Path(__file__).resolve().parent
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_OUT = ROOT / "output" / "scholar_area_suggestions.json"
DEFAULT_REPORT = ROOT / "output" / "scholar_area_suggestions.md"
ALI_CSV_DIR = Path(r"C:\Users\Muhammad Aamir\Desktop\FYP\Project\output\csv")

_SUGGEST_PROMPT = """Scholar's current research areas: {areas}
Here are paper titles from this scholar:
{titles}

Suggest only 0-4 additional research areas that are strongly supported by these papers but missing from the current list.
Prefer from this candidate list when possible: {candidates}
Do not suggest areas already covered.
Return only a comma-separated list of area names, or none."""

_FEWSHOT_SUGGEST = """Suggest missing research areas for a scholar from paper titles. Return comma-separated names or none.

Current areas: machine learning
Titles: BERT applications in natural language processing; Sentiment analysis of tweets using transformers; Named entity recognition for clinical text
Candidates: natural language processing, deep learning, computer vision, cybersecurity
Answer: natural language processing

Current areas: {areas}
Titles: {titles}
Candidates: {candidates}
Answer:"""


def write_json(path: Path, payload: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )


def sample_titles(
    titles: Sequence[str],
    *,
    max_titles: int = 40,
    max_chars: int = 3500,
) -> List[str]:
    """Take a diverse sample of titles that fits the model context window."""
    cleaned = [re.sub(r"\s+", " ", (t or "").strip()) for t in titles if (t or "").strip()]
    if not cleaned:
        return []
    # Prefer longer / more recent-looking first half + spread from rest
    ranked = sorted(cleaned, key=len, reverse=True)
    pick: List[str] = []
    seen: Set[str] = set()
    step = max(1, len(ranked) // max_titles)
    for i in range(0, len(ranked), step):
        t = ranked[i]
        if t.lower() in seen:
            continue
        seen.add(t.lower())
        pick.append(t)
        if len(pick) >= max_titles:
            break
    # Enforce char budget
    out: List[str] = []
    total = 0
    for t in pick:
        add = len(t) + 2
        if total + add > max_chars and out:
            break
        out.append(t)
        total += add
    return out


def format_title_block(titles: Sequence[str]) -> str:
    return "\n".join(f"- {t}" for t in titles)


_WEAK_EVIDENCE_KW = {
    "ct",
    "mri",
    "pet",
    "scan",
    "image",
    "images",
    "detect",
    "detection",
    "classif",
    "classification",
    "model",
    "system",
    "network",
    "data",
    "intelligent",
    "learning",
    "analysis",
    "based",
    "approach",
    "method",
    "visual",
    "recognition",
    "lesion",
    "tumor",
    "patient",
}


def _strong_keyword(kw: str) -> bool:
    k = (kw or "").strip().lower()
    if not k or k in _WEAK_EVIDENCE_KW:
        return False
    # Prefer multi-word phrases or longer specific tokens
    if " " in k:
        return True
    return len(k) >= 5 and k not in _WEAK_EVIDENCE_KW


def title_evidence_scores(
    titles: Sequence[str],
    candidate_areas: Sequence[str],
    bags: Dict[str, List[str]],
) -> Dict[str, Dict[str, object]]:
    """Score missing areas by how often bag keywords appear across titles."""
    scores: Dict[str, Dict[str, object]] = {}
    title_blobs = [" ".join(stem_tokens(tokenize(t))) for t in titles]
    for area in candidate_areas:
        bag = bags.get(area, [])
        if not bag:
            bag = [area] + area.split()
        # Drop ambiguous single-token bag entries that over-fire
        bag = [kw for kw in bag if _strong_keyword(kw)] or [area]
        hit_titles = 0
        matched: Counter[str] = Counter()
        for blob, _title in zip(title_blobs, titles):
            local = []
            for kw in bag:
                stems = " ".join(stem_tokens(tokenize(kw)))
                if stems and stems in blob:
                    local.append(kw)
            if local:
                hit_titles += 1
                matched.update(local[:5])
        scores[area] = {
            "hit_titles": hit_titles,
            "hit_rate": round(hit_titles / max(1, len(titles)), 4),
            "top_matches": [w for w, _ in matched.most_common(8)],
        }
    return scores


def shortlist_candidates(
    evidence: Dict[str, Dict[str, object]],
    *,
    min_hits: int = 3,
    min_rate: float = 0.03,
    top_k: int = 8,
) -> List[str]:
    ranked = sorted(
        evidence.items(),
        key=lambda kv: (int(kv[1]["hit_titles"]), float(kv[1]["hit_rate"])),
        reverse=True,
    )
    out: List[str] = []
    for area, meta in ranked:
        if int(meta["hit_titles"]) < min_hits and float(meta["hit_rate"]) < min_rate:
            continue
        if int(meta["hit_titles"]) <= 0:
            continue
        out.append(area)
        if len(out) >= top_k:
            break
    return out


def parse_suggested_areas(
    text: str,
    *,
    current: Sequence[str],
    allowed: Optional[Sequence[str]] = None,
    max_areas: int = 4,
) -> List[str]:
    """Parse model suggestion text into normalized new areas."""
    raw = (text or "").strip()
    if not raw or raw.lower() in {"none", "n/a", "no", "nothing", "nil"}:
        return []
    # Strip "Answer:" prefixes
    raw = re.sub(r"^(answer|areas?)\s*:\s*", "", raw, flags=re.I).strip()
    if raw.lower() == "none":
        return []

    current_set = {c.lower() for c in current}
    allowed_set = {a.lower() for a in allowed} if allowed is not None else None
    out: List[str] = []
    seen: Set[str] = set()
    for part in re.split(r"[,;\n|/]+", raw):
        part = clean_keyword(part)
        if not part or part in {"none", "n/a"}:
            continue
        for norm in normalize_area(part):
            key = norm.lower()
            if key in current_set or key in seen:
                continue
            if allowed_set is not None and key not in allowed_set:
                # Try fuzzy containment: accept if equals an allowed area
                continue
            seen.add(key)
            out.append(norm)
            if len(out) >= max_areas:
                return out
    return out


def filter_to_supported(
    suggestions: Sequence[str],
    evidence: Dict[str, Dict[str, object]],
    *,
    min_hits: int = 2,
    max_areas: int = 4,
) -> List[str]:
    """Keep suggestions that have real title support."""
    kept: List[str] = []
    for area in suggestions:
        meta = evidence.get(area) or evidence.get(area.lower())
        # evidence keys are already lowercase area names from bags
        if meta is None:
            for k, v in evidence.items():
                if k.lower() == area.lower():
                    meta = v
                    break
        hits = int(meta["hit_titles"]) if meta else 0
        if hits >= min_hits:
            kept.append(area)
        if len(kept) >= max_areas:
            break
    return kept


def build_justifications(
    areas: Sequence[str],
    evidence: Dict[str, Dict[str, object]],
) -> Dict[str, str]:
    out: Dict[str, str] = {}
    for area in areas:
        meta = evidence.get(area, {})
        hits = meta.get("hit_titles", 0)
        matches = meta.get("top_matches", [])
        match_txt = ", ".join(matches[:5]) if matches else "title keyword overlap"
        out[area] = (
            f"Supported by ~{hits} titles with matches such as: {match_txt}."
        )
    return out


def load_ali_daud(
    csv_dir: Path = ALI_CSV_DIR,
    scholar_id: str = "32",
) -> Tuple[str, List[str], List[str]]:
    scholars = {
        r["scholar_id"]: r
        for r in csv.DictReader(open(csv_dir / "scholars.csv", encoding="utf-8-sig"))
    }
    areas_map = {
        r["research_area_id"]: r["area_name"]
        for r in csv.DictReader(
            open(csv_dir / "research_areas.csv", encoding="utf-8-sig")
        )
    }
    sra = [
        r
        for r in csv.DictReader(
            open(csv_dir / "scholar_research_areas.csv", encoding="utf-8-sig")
        )
        if r["scholar_id"] == scholar_id
    ]
    links = [
        r
        for r in csv.DictReader(
            open(csv_dir / "authors_publications.csv", encoding="utf-8-sig")
        )
        if r["scholar_id"] == scholar_id
    ]
    pubs = {
        r["publication_id"]: r
        for r in csv.DictReader(
            open(csv_dir / "publications.csv", encoding="utf-8-sig")
        )
    }
    scholar = scholars.get(scholar_id, {})
    name = scholar.get("scholar_name", f"scholar_{scholar_id}")
    areas = [areas_map.get(r["research_area_id"], "") for r in sra]
    areas = [a for a in areas if a]
    titles: List[str] = []
    for link in links:
        pub = pubs.get(link["publication_id"], {})
        title = (pub.get("title") or "").strip()
        if title:
            titles.append(title)
    return name, areas, titles


def suggest_areas_with_model(
    generator: FlanT5BagGenerator,
    *,
    current_areas: Sequence[str],
    titles_sample: Sequence[str],
    candidates: Sequence[str],
) -> Tuple[List[str], str]:
    areas_txt = ", ".join(current_areas) if current_areas else "(none)"
    titles_txt = "; ".join(titles_sample[:25])
    cand_txt = ", ".join(candidates) if candidates else "(none)"
    prompts = [
        _FEWSHOT_SUGGEST.format(
            areas=areas_txt,
            titles=titles_txt,
            candidates=cand_txt,
        ),
        _SUGGEST_PROMPT.format(
            areas=areas_txt,
            titles=format_title_block(titles_sample[:20]),
            candidates=cand_txt,
        ),
    ]
    raw_parts: List[str] = []
    parsed: List[str] = []
    for prompt in prompts:
        raw = generator.generate_raw(prompt)
        raw_parts.append(raw)
        parsed = parse_suggested_areas(
            raw,
            current=current_areas,
            allowed=candidates if candidates else None,
            max_areas=4,
        )
        if parsed:
            break
    # If model returned nothing usable, fall back to top evidenced candidates
    if not parsed and candidates:
        parsed = list(candidates[:4])
        raw_parts.append("fallback: top title-evidence candidates")
    return parsed, " | ".join(raw_parts)


def run_suggestion(
    *,
    scholar_name: str,
    raw_areas: Sequence[str],
    titles: Sequence[str],
    bags: Dict[str, List[str]],
    generator: Optional[FlanT5BagGenerator],
    max_suggest: int = 4,
    generate_bags: bool = True,
    skip_model_suggest: bool = False,
) -> Dict[str, object]:
    current = normalize_scholar_areas(" | ".join(raw_areas))
    current_set = set(current)
    kept_all = sorted(bags.keys())
    missing = [a for a in kept_all if a not in current_set]

    sample = sample_titles(titles)
    evidence = title_evidence_scores(titles, missing, bags)
    candidates = shortlist_candidates(evidence, top_k=8)

    model_raw = ""
    model_suggestions: List[str] = []
    if skip_model_suggest or generator is None:
        model_raw = "skipped model; used title-evidence shortlist"
    else:
        model_suggestions, model_raw = suggest_areas_with_model(
            generator,
            current_areas=current,
            titles_sample=sample,
            candidates=candidates,
        )

    # Union model picks with top evidenced candidates, ranked by title support
    merged: List[str] = []
    seen: Set[str] = set()
    for area in list(model_suggestions) + list(candidates):
        key = area.lower()
        if key in seen:
            continue
        seen.add(key)
        merged.append(area)

    suggested = filter_to_supported(
        merged,
        evidence,
        min_hits=2,
        max_areas=max_suggest,
    )
    if not suggested and candidates:
        suggested = filter_to_supported(
            candidates,
            evidence,
            min_hits=3,
            max_areas=max_suggest,
        )

    justifications = build_justifications(suggested, evidence)

    bags_out: Dict[str, List[str]] = {}
    bag_raw: Dict[str, str] = {}
    if generate_bags and suggested:
        if generator is None:
            raise RuntimeError("Bag generation requested but model was not loaded")
        for area in suggested:
            print(f"Generating bag for suggested area: {area}")
            bag, raw = generator.generate_bag(area, min_size=25, max_size=30)
            bags_out[area] = bag
            bag_raw[area] = raw

    return {
        "scholar_name": scholar_name,
        "titles_total": len(titles),
        "titles_sampled": len(sample),
        "current_areas_raw": list(raw_areas),
        "current_areas_normalized": current,
        "candidate_shortlist": candidates,
        "candidate_evidence": {
            a: evidence[a] for a in candidates if a in evidence
        },
        "model_raw_suggestion": model_raw,
        "suggested_areas": suggested,
        "justifications": justifications,
        "generated_bags": bags_out,
        "bag_raw_snippets": {k: v[:500] for k, v in bag_raw.items()},
        "note": (
            "Review-only suggestions. Does not modify bags_of_words.json "
            "or the classifier."
        ),
    }


def write_report(path: Path, result: Dict[str, object]) -> None:
    suggested = result.get("suggested_areas") or []
    lines = [
        "# Scholar area suggestions",
        "",
        f"**Scholar:** {result.get('scholar_name')}",
        f"**Titles:** {result.get('titles_total')} (sampled {result.get('titles_sampled')} for prompting)",
        "",
        "## Current areas (normalized)",
        "",
    ]
    for a in result.get("current_areas_normalized") or []:
        lines.append(f"- `{a}`")
    lines += ["", "## Suggested additional areas (0–4)", ""]
    if not suggested:
        lines.append("_None — no strongly supported missing areas._")
    else:
        just = result.get("justifications") or {}
        for a in suggested:
            lines.append(f"- **`{a}`** — {just.get(a, '')}")
    lines += ["", "## Candidate shortlist (title evidence)", ""]
    ev = result.get("candidate_evidence") or {}
    for a, meta in ev.items():
        lines.append(
            f"- `{a}`: {meta.get('hit_titles')} titles "
            f"(matches: {', '.join(meta.get('top_matches') or [])})"
        )
    bags = result.get("generated_bags") or {}
    lines += ["", "## Generated bags", ""]
    if not bags:
        lines.append("_No bags generated._")
    else:
        for area, kw in bags.items():
            lines.append(f"- **`{area}`** ({len(kw)}): {', '.join(kw[:10])} …")
    lines += [
        "",
        "## Note",
        "",
        str(result.get("note") or ""),
        "",
    ]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines), encoding="utf-8")


def parse_args(argv: Optional[Sequence[str]] = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Suggest missing scholar research areas with local flan-t5-large."
    )
    p.add_argument("--scholar-name", type=str, default="scholar")
    p.add_argument(
        "--areas",
        type=str,
        default="",
        help='Pipe/comma-separated current areas, e.g. "ML|NLP|IoT"',
    )
    p.add_argument(
        "--titles-file",
        type=Path,
        default=None,
        help="Text file with one title per line",
    )
    p.add_argument(
        "--demo-ali-daud",
        action="store_true",
        help="Load Ali Daud (scholar_id 32) from scraped CSVs",
    )
    p.add_argument(
        "--csv-dir",
        type=Path,
        default=ALI_CSV_DIR,
        help="CSV directory for --demo-ali-daud",
    )
    p.add_argument("--model", type=Path, default=DEFAULT_MODEL)
    p.add_argument("--bags", type=Path, default=DEFAULT_BAGS)
    p.add_argument("--output", type=Path, default=DEFAULT_OUT)
    p.add_argument("--report", type=Path, default=DEFAULT_REPORT)
    p.add_argument("--max-suggest", type=int, default=4)
    p.add_argument("--device", type=str, default=None)
    p.add_argument(
        "--no-bags",
        action="store_true",
        help="Only suggest areas; skip keyword bag generation",
    )
    p.add_argument(
        "--evidence-only",
        action="store_true",
        help="Skip HF suggestion; use title-evidence shortlist only (fast test)",
    )
    return p.parse_args(list(argv) if argv is not None else None)


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = parse_args(argv)

    if not args.bags.exists():
        print(f"Bags not found: {args.bags}", file=sys.stderr)
        return 1
    bags = load_json(args.bags)
    if not isinstance(bags, dict):
        print("bags JSON must be an object", file=sys.stderr)
        return 1

    if args.demo_ali_daud:
        if not args.csv_dir.exists():
            print(f"CSV dir not found: {args.csv_dir}", file=sys.stderr)
            return 1
        name, raw_areas, titles = load_ali_daud(args.csv_dir)
        print(f"Demo Ali Daud: {len(titles)} titles, areas={raw_areas}")
    else:
        name = args.scholar_name
        raw_areas = [
            p.strip()
            for p in re.split(r"[|,]", args.areas)
            if p.strip()
        ]
        if args.titles_file is None or not args.titles_file.exists():
            print("Provide --titles-file or --demo-ali-daud", file=sys.stderr)
            return 1
        titles = [
            ln.strip()
            for ln in args.titles_file.read_text(encoding="utf-8").splitlines()
            if ln.strip() and not ln.strip().startswith("#")
        ]

    if not titles:
        print("No titles provided", file=sys.stderr)
        return 1

    need_model = not args.evidence_only
    generator = None
    if need_model or not args.no_bags:
        if not args.model.exists():
            print(f"Model not found: {args.model}", file=sys.stderr)
            return 1
        generator = FlanT5BagGenerator(
            args.model,
            device=args.device,
            max_new_tokens=96,
        )

    result = run_suggestion(
        scholar_name=name,
        raw_areas=raw_areas,
        titles=titles,
        bags=bags,
        generator=generator,
        max_suggest=args.max_suggest,
        generate_bags=not args.no_bags,
        skip_model_suggest=args.evidence_only,
    )

    write_json(args.output, result)
    write_report(args.report, result)
    print(f"Suggested: {result['suggested_areas']}")
    print(f"Wrote {args.output}")
    print(f"Report → {args.report}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
