"""Unit tests for scholar area suggestion helpers (no HF model load)."""

from __future__ import annotations

import unittest

from suggest_scholar_areas import (
    filter_to_supported,
    parse_suggested_areas,
    sample_titles,
    shortlist_candidates,
    title_evidence_scores,
)


class TestSuggestScholarAreas(unittest.TestCase):
    def test_sample_titles_respects_limits(self) -> None:
        titles = [f"Title number {i} about machine learning systems" for i in range(100)]
        sample = sample_titles(titles, max_titles=10, max_chars=500)
        self.assertLessEqual(len(sample), 10)
        self.assertLessEqual(sum(len(t) for t in sample), 500)

    def test_parse_suggested_areas_filters_current_and_none(self) -> None:
        self.assertEqual(
            parse_suggested_areas("none", current=["machine learning"]),
            [],
        )
        got = parse_suggested_areas(
            "natural language processing, machine learning, deep learning",
            current=["machine learning"],
            allowed=[
                "natural language processing",
                "deep learning",
                "computer vision",
            ],
            max_areas=4,
        )
        self.assertEqual(
            got,
            ["natural language processing", "deep learning"],
        )

    def test_title_evidence_shortlist(self) -> None:
        titles = [
            "BERT applications in natural language processing: a review",
            "Exploring deep learning and natural language processing trends",
            "Named entity recognition with transformers",
            "Sentiment analysis of product reviews",
            "Topic models for text mining",
        ] * 2
        bags = {
            "natural language processing": [
                "natural language",
                "bert",
                "sentiment",
                "named entity",
                "topic model",
                "text mining",
            ],
            "computer vision": ["object detection", "image segmentation"],
            "cybersecurity": ["malware", "intrusion"],
        }
        evidence = title_evidence_scores(
            titles,
            ["natural language processing", "computer vision", "cybersecurity"],
            bags,
        )
        short = shortlist_candidates(evidence, min_hits=2, top_k=3)
        self.assertIn("natural language processing", short)
        kept = filter_to_supported(
            ["natural language processing", "cybersecurity"],
            evidence,
            min_hits=2,
        )
        self.assertEqual(kept, ["natural language processing"])


if __name__ == "__main__":
    unittest.main()
