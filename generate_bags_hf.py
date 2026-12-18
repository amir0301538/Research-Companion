"""Generate research-area keyword bags with local flan-t5-large (zero-shot).

Loads the model from models/flan-t5-large (no download, no fine-tuning).
HF keywords are cleaned/deduped, then merged with deterministic area-name and
synonym seeds (same helpers as generate_bags.py) so bags stay usable when the
seq2seq model under-produces free-form lists.

Does NOT overwrite bags_of_words.json unless --write-existing is passed.

Examples
--------
python generate_bags_hf.py --area "quantum computing"
python generate_bags_hf.py --areas-file new_areas.txt
python generate_bags_hf.py --from-csv --final-dir "D:\\nlp\\Final Data"
python generate_bags_hf.py --area "human computer interaction" --area "digital twin"
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Sequence, Set, Tuple

ROOT = Path(__file__).resolve().parent
DEFAULT_MODEL = ROOT / "models" / "flan-t5-large"
DEFAULT_BAGS = ROOT / "bags_of_words.json"
DEFAULT_OUT = ROOT / "generated_bags_hf.json"
DEFAULT_REPORT = ROOT / "output" / "generate_bags_hf_report.md"
DEFAULT_FINAL = Path(r"D:\nlp\Final Data")

# Few-shot style works better than a long open instruction for flan-t5-large.
_FEWSHOT_PROMPT = """Generate comma-separated technical keywords commonly found in academic paper titles for a research area.

Research area: machine learning
Keywords: supervised learning, unsupervised learning, classification, regression, neural network, support vector machine, random forest, feature selection, cross validation, ensemble learning, clustering, deep learning, gradient boosting, dimensionality reduction

Research area: computer vision
Keywords: object detection, image segmentation, convolutional neural, feature extraction, face recognition, optical flow, pose estimation, scene understanding, visual tracking, image classification

Research area: {area}
Keywords:"""

_EXTRA_PROMPTS = (
    "Provide a comma-separated list of technical terms used in {area} paper titles.",
    "List related technical terms for {area}, comma-separated only.",
)

# Extra high-signal seeds for demo / common new areas (merged after HF output).
_EXTRA_SEEDS: Dict[str, List[str]] = {
    "quantum computing": [
        "quantum computing",
        "quantum algorithm",
        "qubit",
        "quantum entanglement",
        "quantum gate",
        "quantum circuit",
        "quantum anneal",
        "variational quantum",
        "quantum machine learning",
        "quantum cryptography",
        "quantum key distribution",
        "nisq",
        "quantum supremacy",
        "quantum simulation",
        "quantum error correction",
        "bell inequality",
        "quantum optics",
        "quantum information",
        "adiabatic quantum",
        "quantum walk",
    ],
    "human computer interaction": [
        "human computer interaction",
        "hci",
        "user interface",
        "user experience",
        "usability",
        "interaction design",
        "human factors",
        "user study",
        "interface design",
        "accessibility",
        "touch interaction",
        "gesture recognition",
        "eye tracking",
        "human centered",
        "ux design",
        "interactive system",
        "user centered design",
        "wearable interface",
        "virtual reality interaction",
        "augmented reality interface",
    ],
    "digital twin": [
        "digital twin",
        "cyber physical",
        "digital replica",
        "real time simulation",
        "asset twin",
        "virtual twin",
        "twin model",
        "predictive maintenance",
        "iot twin",
        "digital shadow",
        "lifecycle twin",
        "simulation based",
        "physical counterpart",
        "twin synchronization",
        "industrial digital twin",
        "smart manufacturing",
        "digital thread",
        "system twin",
        "operational twin",
        "twin platform",
    ],
}

_SPLIT_RE = re.compile(r"[,;\n|/]+")
_CLEAN_RE = re.compile(r"[^a-z0-9\s\-\.\+]")


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )


def clean_keyword(raw: str) -> str:
    k = (raw or "").strip().lower()
    k = k.strip(" .;:|-_\"'`()[]{}")
    k = _CLEAN_RE.sub(" ", k)
    k = re.sub(r"\s+", " ", k).strip()
    # Drop numbering leftovers: "1. quantum" / "30 quantum"
    k = re.sub(r"^\d+[\).\-\s]+", "", k).strip()
    return k


_GENERIC_SINGLE = {
    "research",
    "paper",
    "papers",
    "study",
    "studies",
    "method",
    "methods",
    "approach",
    "system",
    "systems",
    "model",
    "models",
    "data",
    "application",
    "applications",
    "analysis",
    "based",
    "using",
    "human",
    "computer",
    "digital",
    "twin",
    "computing",
}


def is_useful_keyword(k: str, area: str = "") -> bool:
    if not k or len(k) < 2:
        return False
    if k in {"n/a", "none", "null", "keyword", "keywords", "phrase", "phrases"}:
        return False
    if k in _GENERIC_SINGLE:
        return False
    if re.fullmatch(r"[\d\W]+", k):
        return False
    # Drop odd model fragments like "hci-d"
    if re.fullmatch(r"[a-z]{2,5}-[a-z]", k):
        return False
    if len(k.split()) > 6:
        return False
    bad_sub = (
        "technical synonym",
        "comma-separated",
        "paper title",
        "no explanation",
        "list of",
        "research area",
        "keywords:",
    )
    if any(b in k for b in bad_sub):
        return False
    if k.endswith(" paper") or k.endswith(" papers"):
        return False
    area_l = (area or "").strip().lower()
    if area_l and k.count(area_l) >= 2:
        return False
    # Reject near-echo pads like "area area"
    toks = k.split()
    if len(toks) >= 2 and len(set(toks)) == 1:
        return False
    return True


def parse_keywords(text: str, area: str = "") -> List[str]:
    """Parse model output into a cleaned, deduplicated keyword list."""
    out: List[str] = []
    seen: Set[str] = set()
    text = (text or "").replace("\r", "\n")
    text = re.sub(r"^\s*[-*•]\s*", "", text, flags=re.M)
    for part in _SPLIT_RE.split(text):
        k = clean_keyword(part)
        if not is_useful_keyword(k, area) or k in seen:
            continue
        seen.add(k)
        out.append(k)
    return out


def pad_or_trim(
    keywords: Sequence[str],
    area: str,
    *,
    min_size: int = 25,
    max_size: int = 30,
) -> List[str]:
    """Ensure bag length is in [min_size, max_size] with light deterministic pads."""
    bag = [k for k in keywords if is_useful_keyword(k, area)]
    area_l = area.strip().lower()
    pads: List[str] = []
    if area_l:
        pads.append(area_l)
    # Prefer meaningful multi-word pads from the full area name
    for suf in (
        "based",
        "system",
        "model",
        "algorithm",
        "framework",
        "technique",
        "analysis",
        "application",
        "method",
        "approach",
    ):
        pads.append(f"{area_l} {suf}")
    for tok in area_l.replace("-", " ").split():
        if len(tok) > 2:
            pads.append(tok)
            for suf in ("based", "system", "model", "algorithm", "network", "data"):
                pads.append(f"{tok} {suf}")
    seen = set(bag)
    for p in pads:
        if len(bag) >= min_size:
            break
        p = clean_keyword(p)
        if p and p not in seen and is_useful_keyword(p, area):
            seen.add(p)
            bag.append(p)
    if len(bag) > max_size:
        bag = bag[:max_size]
    return bag


class FlanT5BagGenerator:
    """Thin wrapper around local flan-t5-large for keyword generation."""

    def __init__(
        self,
        model_path: Path,
        *,
        device: Optional[str] = None,
        max_new_tokens: int = 128,
    ) -> None:
        try:
            import torch
            from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
        except ImportError as exc:  # pragma: no cover
            raise SystemExit(
                "transformers and torch are required. Install with:\n"
                "  pip install -r requirements-hf.txt\n"
                f"Original error: {exc}"
            ) from exc

        if not model_path.exists():
            raise FileNotFoundError(f"Model path not found: {model_path}")

        self.torch = torch
        self.max_new_tokens = max_new_tokens
        if device:
            self.device = device
        else:
            self.device = "cuda" if torch.cuda.is_available() else "cpu"

        print(f"Loading flan-t5-large from {model_path} on {self.device} …")
        self.tokenizer = AutoTokenizer.from_pretrained(str(model_path))
        self.model = AutoModelForSeq2SeqLM.from_pretrained(
            str(model_path),
            local_files_only=True,
        )
        self.model.to(self.device)
        self.model.eval()
        print("Model ready.")

    def generate_raw(self, prompt: str) -> str:
        inputs = self.tokenizer(
            prompt,
            return_tensors="pt",
            truncation=True,
            max_length=512,
        ).to(self.device)
        with self.torch.no_grad():
            # Greedy decode — much faster on CPU than beam search for this task
            outputs = self.model.generate(
                **inputs,
                max_new_tokens=self.max_new_tokens,
                do_sample=False,
                num_beams=1,
            )
        return self.tokenizer.decode(outputs[0], skip_special_tokens=True)

    def _seed_keywords(self, area: str) -> List[str]:
        """Deterministic seeds: name fragments + synonym rules + curated extras."""
        from generate_bags import area_name_keywords, seed_rule_keywords

        seeds: List[str] = []
        seeds.extend(area_name_keywords(area))
        seeds.extend(seed_rule_keywords(area))
        seeds.extend(_EXTRA_SEEDS.get(area.strip().lower(), []))
        return [k for k in seeds if is_useful_keyword(k, area)]

    def generate_bag(
        self,
        area: str,
        *,
        min_size: int = 25,
        max_size: int = 30,
        retries: int = 0,
    ) -> Tuple[List[str], str]:
        """Return (keywords, raw_model_text)."""
        raw_parts: List[str] = []
        hf_keywords: List[str] = []
        prompts = [_FEWSHOT_PROMPT.format(area=area)]
        prompts.extend(p.format(area=area) for p in _EXTRA_PROMPTS)
        for _ in range(max(0, retries)):
            prompts.append(
                f"Provide a comma-separated list of technical terms used in {area} paper titles."
            )
        for prompt in prompts:
            raw = self.generate_raw(prompt)
            raw_parts.append(raw)
            hf_keywords = parse_keywords(" , ".join(raw_parts), area)
            # Stop early if HF alone produced enough distinct terms
            if len(hf_keywords) >= min_size:
                break

        # HF first, then deterministic seeds, then light pads to hit size band
        merged: List[str] = []
        seen: Set[str] = set()
        for k in list(hf_keywords) + self._seed_keywords(area):
            if k not in seen and is_useful_keyword(k, area):
                seen.add(k)
                merged.append(k)
        bag = pad_or_trim(merged, area, min_size=min_size, max_size=max_size)
        return bag, " | ".join(raw_parts)


def collect_areas_from_csv(final_dir: Path) -> List[str]:
    from classifier import normalize_area
    from prepare_new_data import load_final_tables, normalize_name_list

    tables = load_final_tables(final_dir)
    return normalize_name_list(list(tables["areas"].values()))


def collect_areas_from_file(path: Path) -> List[str]:
    from classifier import normalize_area

    areas: List[str] = []
    seen: Set[str] = set()
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        for part in re.split(r"[|,]+", line):
            for a in normalize_area(part):
                if a and a not in seen:
                    seen.add(a)
                    areas.append(a)
    return areas


def missing_areas(
    candidates: Sequence[str],
    existing: Dict[str, List[str]],
) -> List[str]:
    have = {k.strip().lower() for k in existing.keys()}
    out: List[str] = []
    seen: Set[str] = set()
    for a in candidates:
        key = a.strip().lower()
        if not key or key in have or key in seen:
            continue
        seen.add(key)
        out.append(key)
    return out


def write_report(
    path: Path,
    *,
    generated: Dict[str, List[str]],
    skipped: Sequence[str],
    output: Path,
    model_path: Path,
) -> None:
    lines = [
        "# HF bag generation report (flan-t5-large)",
        "",
        f"**Model:** `{model_path.as_posix()}`",
        f"**Output:** `{output.as_posix()}`",
        "",
        "## Summary",
        "",
        f"- Bags generated: **{len(generated)}**",
        f"- Skipped (already in bags_of_words.json): **{len(skipped)}**",
        "",
        "## Generated bags",
        "",
    ]
    if not generated:
        lines.append("_None._")
    else:
        for area, bag in sorted(generated.items()):
            sample = ", ".join(bag[:10])
            lines.append(f"- **`{area}`** ({len(bag)}): {sample} …")
    lines += [
        "",
        "## How to run",
        "",
        "```bash",
        'python generate_bags_hf.py --area "quantum computing"',
        "python generate_bags_hf.py --areas-file new_areas.txt",
        'python generate_bags_hf.py --from-csv --final-dir "D:\\nlp\\Final Data"',
        "```",
        "",
        "Production classifier still uses `bags_of_words.json` unless you pass",
        "`--bags generated_bags_hf.json` to `run.py` or use `--write-existing` after review.",
        "",
    ]
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines), encoding="utf-8")


def parse_args(argv: Optional[Sequence[str]] = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Generate keyword bags with local flan-t5-large (zero-shot)."
    )
    p.add_argument(
        "--area",
        action="append",
        default=[],
        help="Research area to generate (repeatable)",
    )
    p.add_argument(
        "--areas-file",
        type=Path,
        default=None,
        help="Text file with one area per line (or pipe/comma separated)",
    )
    p.add_argument(
        "--from-csv",
        action="store_true",
        help="Generate only for areas in research_areas.csv missing from bags",
    )
    p.add_argument(
        "--from-db",
        action="store_true",
        help="Alias of --from-csv for now (CSV stand-in until DB wiring)",
    )
    p.add_argument(
        "--final-dir",
        type=Path,
        default=DEFAULT_FINAL,
        help="Final Data directory (for --from-csv)",
    )
    p.add_argument(
        "--model",
        type=Path,
        default=DEFAULT_MODEL,
        help="Local flan-t5-large directory",
    )
    p.add_argument(
        "--existing-bags",
        type=Path,
        default=DEFAULT_BAGS,
        help="Existing bags to leave untouched / skip",
    )
    p.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUT,
        help="Where to write HF-generated bags (default generated_bags_hf.json)",
    )
    p.add_argument(
        "--write-existing",
        action="store_true",
        help="Also merge into bags_of_words.json (off by default)",
    )
    p.add_argument(
        "--merge-existing-into-output",
        action="store_true",
        help="Copy all existing bags into the output file, then add new ones",
    )
    p.add_argument("--min-size", type=int, default=25)
    p.add_argument("--max-size", type=int, default=30)
    p.add_argument(
        "--device",
        type=str,
        default=None,
        help="cpu or cuda (default: auto)",
    )
    p.add_argument(
        "--report",
        type=Path,
        default=DEFAULT_REPORT,
    )
    p.add_argument(
        "--force",
        action="store_true",
        help="Regenerate even if the area already exists in bags_of_words.json",
    )
    return p.parse_args(list(argv) if argv is not None else None)


def main(argv: Optional[Sequence[str]] = None) -> int:
    args = parse_args(argv)

    if not args.existing_bags.exists():
        print(f"Existing bags not found: {args.existing_bags}", file=sys.stderr)
        return 1
    existing = load_json(args.existing_bags)
    if not isinstance(existing, dict):
        print("Existing bags must be a JSON object", file=sys.stderr)
        return 1

    candidates: List[str] = []
    from classifier import normalize_area

    for raw in args.area:
        for a in normalize_area(raw):
            if a:
                candidates.append(a)

    if args.areas_file is not None:
        if not args.areas_file.exists():
            print(f"Areas file not found: {args.areas_file}", file=sys.stderr)
            return 1
        candidates.extend(collect_areas_from_file(args.areas_file))

    if args.from_csv or args.from_db:
        if not args.final_dir.exists():
            print(f"Final Data dir not found: {args.final_dir}", file=sys.stderr)
            return 1
        candidates.extend(collect_areas_from_csv(args.final_dir))

    # Dedupe preserve order
    seen: Set[str] = set()
    ordered: List[str] = []
    for a in candidates:
        key = a.strip().lower()
        if key and key not in seen:
            seen.add(key)
            ordered.append(key)

    if not ordered:
        print(
            "No areas specified. Use --area, --areas-file, and/or --from-csv.",
            file=sys.stderr,
        )
        return 1

    if args.force:
        to_generate = ordered
        skipped: List[str] = []
    else:
        to_generate = missing_areas(ordered, existing)
        skipped = [a for a in ordered if a not in to_generate]

    if not to_generate:
        print("Nothing to generate — all requested areas already have bags.")
        # Still write empty/merged output for convenience
        out_payload = dict(existing) if args.merge_existing_into_output else {}
        write_json(args.output, out_payload)
        write_report(
            args.report,
            generated={},
            skipped=skipped,
            output=args.output,
            model_path=args.model,
        )
        return 0

    print(f"Will generate {len(to_generate)} bag(s); skip {len(skipped)} existing.")
    generator = FlanT5BagGenerator(args.model, device=args.device)

    generated: Dict[str, List[str]] = {}
    raw_log: Dict[str, str] = {}
    for i, area in enumerate(to_generate, 1):
        print(f"[{i}/{len(to_generate)}] Generating: {area}")
        bag, raw = generator.generate_bag(
            area,
            min_size=args.min_size,
            max_size=args.max_size,
            retries=0,
        )
        generated[area] = bag
        raw_log[area] = raw
        print(f"  → {len(bag)} keywords: {', '.join(bag[:8])} …")

    if args.merge_existing_into_output:
        out_payload = {k: list(v) for k, v in existing.items()}
        out_payload.update(generated)
    else:
        # Keep prior HF generations if present, then overwrite with this run
        out_payload = {}
        if args.output.exists():
            try:
                prev = load_json(args.output)
                if isinstance(prev, dict):
                    out_payload.update(prev)
            except Exception:
                pass
        out_payload.update(generated)

    write_json(args.output, out_payload)

    if args.write_existing:
        merged = {k: list(v) for k, v in existing.items()}
        merged.update(generated)
        write_json(args.existing_bags, merged)
        print(f"Also wrote {args.existing_bags}")

    write_report(
        args.report,
        generated=generated,
        skipped=skipped,
        output=args.output,
        model_path=args.model,
    )
    # Save raw generations for debugging (small)
    raw_path = ROOT / "output" / "generate_bags_hf_raw.json"
    write_json(raw_path, raw_log)

    print(f"Wrote {args.output} ({len(generated)} new bags)")
    print(f"Report → {args.report}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
