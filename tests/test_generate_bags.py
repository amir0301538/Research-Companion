"""Tests for automatic bag generation (does not mutate bags_of_words.json)."""

from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from generate_bags import build_bags, generate_bag_for_area, main as generate_main

ROOT = Path(__file__).resolve().parents[1]


class TestGenerateBags(unittest.TestCase):
    def test_generate_bag_size_bounds(self) -> None:
        bag = generate_bag_for_area(
            "quantum computing",
            [
                "Quantum algorithms for optimization",
                "Qubit entanglement in quantum networks",
                "A survey of quantum computing applications",
            ]
            * 3,
            target_size=28,
        )
        self.assertGreaterEqual(len(bag), 25)
        self.assertLessEqual(len(bag), 30)
        self.assertIn("quantum computing", bag)

    def test_existing_bags_preserved(self) -> None:
        existing = {
            "machine learning": ["machine learning", "svm"]
            + [f"kw{i}" for i in range(26)],
            "deep learning": ["deep learning", "cnn"]
            + [f"dl{i}" for i in range(26)],
        }
        bags, kept, generated = build_bags(
            existing,
            ["machine learning", "quantum computing"],
            {"quantum computing": ["Quantum annealing for scheduling"] * 5},
            extra_areas=["human computer interaction"],
        )
        self.assertEqual(bags["machine learning"], existing["machine learning"])
        self.assertEqual(bags["deep learning"], existing["deep learning"])
        self.assertIn("machine learning", kept)
        self.assertIn("quantum computing", generated)
        self.assertIn("human computer interaction", generated)
        self.assertGreaterEqual(len(bags["quantum computing"]), 25)

    def test_cli_writes_generated_not_existing_by_default(self) -> None:
        existing_path = ROOT / "bags_of_words.json"
        before = existing_path.read_text(encoding="utf-8")
        original = json.loads(before)
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            flat = tmp_path / "flat.csv"
            flat.write_text(
                "SCHOLAR_RESEARCH_AREAS,PUBLICATION_TITLE\n"
                "machine learning|deep learning,Deep learning for image classification\n",
                encoding="utf-8",
            )
            out = tmp_path / "generated_bags.json"
            report = tmp_path / "report.md"
            rc = generate_main(
                [
                    "--final-dir",
                    str(tmp_path / "missing_final"),
                    "--flat-csv",
                    str(flat),
                    "--existing-bags",
                    str(existing_path),
                    "--output",
                    str(out),
                    "--report",
                    str(report),
                    "--extra-areas",
                    "quantum computing|human computer interaction",
                ]
            )
            self.assertEqual(rc, 0)
            self.assertTrue(out.exists())
            payload = json.loads(out.read_text(encoding="utf-8"))
            for k, v in original.items():
                self.assertEqual(payload[k], v)
            self.assertIn("quantum computing", payload)
            self.assertIn("human computer interaction", payload)
            self.assertGreaterEqual(len(payload["quantum computing"]), 25)
            self.assertLessEqual(len(payload["quantum computing"]), 30)
            # Production bags file untouched
            self.assertEqual(existing_path.read_text(encoding="utf-8"), before)


if __name__ == "__main__":
    unittest.main()
