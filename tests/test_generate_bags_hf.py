"""Unit tests for HF bag helpers (no model load required)."""

from __future__ import annotations

import unittest

from generate_bags_hf import clean_keyword, is_useful_keyword, pad_or_trim, parse_keywords


class TestGenerateBagsHFHelpers(unittest.TestCase):
    def test_parse_keywords_dedupes_and_cleans(self) -> None:
        raw = "Qubit, quantum algorithm, Qubit, research, quantum computing quantum computing"
        got = parse_keywords(raw, area="quantum computing")
        self.assertIn("qubit", got)
        self.assertIn("quantum algorithm", got)
        self.assertNotIn("research", got)
        self.assertTrue(all(got.count(x) == 1 for x in got))

    def test_pad_reaches_min_size(self) -> None:
        bag = pad_or_trim(["quantum computing", "qubit"], "quantum computing", min_size=25, max_size=30)
        self.assertGreaterEqual(len(bag), 25)
        self.assertLessEqual(len(bag), 30)
        self.assertIn("quantum computing", bag)

    def test_rejects_generic_singletons(self) -> None:
        self.assertFalse(is_useful_keyword("research", "digital twin"))
        self.assertTrue(is_useful_keyword("digital twin", "digital twin"))
        self.assertEqual(clean_keyword("  1. HCI  "), "hci")


if __name__ == "__main__":
    unittest.main()
