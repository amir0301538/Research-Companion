"""Unit tests for pipeline helpers (no HF / Full Data required)."""

from __future__ import annotations

import unittest

from pipeline import build_working_bags, scholar_needs_enrichment


class TestPipelineHelpers(unittest.TestCase):
    def test_needs_enrichment_when_too_few_areas(self) -> None:
        bags = {"machine learning": ["ml"], "deep learning": ["dl"]}
        self.assertTrue(
            scholar_needs_enrichment(["machine learning"], bags, min_areas=4)
        )
        self.assertFalse(
            scholar_needs_enrichment(
                ["machine learning", "deep learning", "nlp", "cv"],
                {
                    "machine learning": ["a"],
                    "deep learning": ["b"],
                    "nlp": ["c"],
                    "cv": ["d"],
                },
                min_areas=4,
            )
        )

    def test_needs_enrichment_when_bag_missing(self) -> None:
        bags = {"machine learning": ["ml"]}
        self.assertTrue(
            scholar_needs_enrichment(
                ["machine learning", "deep learning", "a", "b"],
                bags,
                min_areas=4,
            )
        )

    def test_build_working_bags_keeps_production(self) -> None:
        base = {"machine learning": ["ml", "svm"]}
        extra = {"quantum computing": ["qubit"]}
        merged = build_working_bags(base, extra)
        self.assertEqual(merged["machine learning"], ["ml", "svm"])
        self.assertEqual(merged["quantum computing"], ["qubit"])
        # production dict not mutated
        self.assertNotIn("quantum computing", base)


if __name__ == "__main__":
    unittest.main()
