"""Unit tests for exceptional cases and core classifier behaviour."""

from __future__ import annotations

import json
import unittest
from pathlib import Path

from classifier import (
    classify,
    compute_kept_areas_from_rows,
    is_bad_title,
    normalize_area,
    normalize_scholar_areas,
)

ROOT = Path(__file__).resolve().parents[1]
BAGS = json.loads((ROOT / "bags_of_words.json").read_text(encoding="utf-8"))
CONFIG = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
KEPT = list(BAGS.keys())


def _cls(title, venue, areas):
    return classify(
        title,
        venue,
        areas,
        bags=BAGS,
        kept_areas=KEPT,
        config=CONFIG,
    )


class TestNormalize(unittest.TestCase):
    def test_aliases(self):
        self.assertEqual(normalize_area("AI"), ["artificial intelligence"])
        self.assertEqual(normalize_area("a.i"), ["artificial intelligence"])
        self.assertEqual(normalize_area("A.I."), ["artificial intelligence"])
        self.assertEqual(normalize_area("ML"), ["machine learning"])
        self.assertEqual(normalize_area("IoT"), ["internet of things"])
        self.assertEqual(normalize_area("NLP"), ["natural language processing"])
        self.assertEqual(normalize_area("cyber security"), ["cybersecurity"])
        self.assertEqual(normalize_area("genai"), ["generative ai"])
        self.assertEqual(normalize_area("bci"), ["brain-computer interfacing"])
        self.assertEqual(normalize_area("fnirs"), ["brain-computer interfacing"])
        self.assertEqual(
            normalize_area("digital signal processing"), ["signal processing"]
        )
        self.assertEqual(normalize_area("security"), ["information security"])
        self.assertEqual(
            normalize_area("information hiding"), ["information security"]
        )
        self.assertEqual(
            normalize_area("machine/deep learning"),
            ["machine learning", "deep learning"],
        )
        self.assertEqual(
            normalize_area("Wireless Communication"),
            ["wireless communications"],
        )
        self.assertEqual(normalize_area("Healthcare"), ["medicine"])
        self.assertEqual(normalize_area("Cryptology"), ["cryptography"])

    def test_fuzzy_typos_map_to_canonical(self):
        self.assertEqual(
            normalize_area("artifical intelligence"),
            ["artificial intelligence"],
        )
        self.assertEqual(
            normalize_area("machne learning"),
            ["machine learning"],
        )
        self.assertEqual(
            normalize_area("natural language processsing"),
            ["natural language processing"],
        )
        # Far-off strings must not fuzzy-map
        self.assertEqual(normalize_area("quantum baking science"), ["quantum baking science"])

    def test_scholar_split(self):
        areas = normalize_scholar_areas("A.I | Deep Learning | IoT")
        self.assertEqual(
            areas,
            ["artificial intelligence", "deep learning", "internet of things"],
        )


class TestExceptionA_NoDefaultSingleArea(unittest.TestCase):
    """Scholar with only AI and many pubs: never assign by default."""

    def test_medical_paper_not_forced_to_ai(self):
        result = _cls(
            "Duration of antibiotics in complicated appendicitis",
            "Surgical Endoscopy",
            ["artificial intelligence"],
        )
        self.assertEqual(result["area"], "Unclassified")
        self.assertEqual(result["reason"], "NO_MATCH")

    def test_chemistry_paper_not_forced(self):
        result = _cls(
            "Facile synthesis of water-soluble silver nanoclusters for photocatalytic degradation of dyes",
            "Journal of Molecular Liquids",
            ["artificial intelligence"],
        )
        self.assertEqual(result["area"], "Unclassified")
        self.assertIn(result["reason"], {"NO_MATCH", "BAD_TITLE"})

    def test_real_ai_match_still_works(self):
        result = _cls(
            "Ontology based image retrieval framework using qualitative semantic image descriptions",
            "Multimedia Tools and Applications",
            ["artificial intelligence"],
        )
        self.assertEqual(result["area"], "artificial intelligence")
        self.assertEqual(result["reason"], "MATCH")
        self.assertGreaterEqual(result["score"], CONFIG["min_score"])


class TestExceptionB_NoCommonArea(unittest.TestCase):
    def test_erp_scholar_all_unclassified(self):
        result = _cls(
            "Enterprise resource planning implementation success factors in manufacturing",
            "Information Systems Journal",
            ["enterprise resource planning implementation"],
        )
        self.assertEqual(result["area"], "Unclassified")
        self.assertEqual(result["reason"], "NO_COMMON_AREA")


class TestExceptionC_NoMatch(unittest.TestCase):
    def test_no_keyword_match(self):
        result = _cls(
            "Callus induction and regeneration of plants from anthers of rapeseed",
            "Plant Cell Reports",
            ["internet of things", "wireless communications"],
        )
        self.assertEqual(result["area"], "Unclassified")
        self.assertEqual(result["reason"], "NO_MATCH")


class TestExceptionD_BadTitle(unittest.TestCase):
    def test_empty_title(self):
        result = _cls("", "IEEE Access", ["machine learning"])
        self.assertEqual(result["reason"], "BAD_TITLE")

    def test_short_title(self):
        result = _cls("Hi", "IEEE Access", ["machine learning"])
        self.assertEqual(result["reason"], "BAD_TITLE")

    def test_junk_title(self):
        self.assertTrue(is_bad_title("!!! ??? ###"))
        result = _cls("!!! ??? ###", "Venue", ["machine learning"])
        self.assertEqual(result["reason"], "BAD_TITLE")

    def test_author_list_style(self):
        title = "John Smith, Jane Doe, Robert Brown and Alice White"
        self.assertTrue(is_bad_title(title))


class TestExceptionE_DuplicateTitles(unittest.TestCase):
    def test_identical_results(self):
        title = "Deep learning for journal recommendation system of research papers"
        a = _cls(title, "Scientometrics", ["machine learning", "agentic ai"])
        b = _cls(title, "Scientometrics", ["machine learning", "agentic ai"])
        self.assertEqual(a, b)
        self.assertEqual(a["area"], "machine learning")


class TestExceptionF_MissingVenueYear(unittest.TestCase):
    def test_missing_venue_classifies_from_title(self):
        result = _cls(
            "A crowdsourcing-based framework for machine readable parallel corpus for sign languages using machine learning",
            None,
            ["machine learning"],
        )
        self.assertEqual(result["area"], "machine learning")
        self.assertEqual(result["reason"], "MATCH")

    def test_empty_venue_does_not_crash(self):
        result = _cls(
            "Towards big data electricity theft detection based on improved rusboost classifiers in smart grid",
            "",
            ["cybersecurity", "deep learning", "machine learning"],
        )
        self.assertIn(result["area"], {"machine learning", "Unclassified", "cybersecurity", "deep learning"})


class TestExceptionG_BroadAreas(unittest.TestCase):
    def test_business_model_not_ai(self):
        result = _cls(
            "Amra korbo joy: a self-sustaining business model for entrepreneurs with profitability",
            "BRAC University",
            ["artificial intelligence", "deep learning"],
        )
        self.assertEqual(result["area"], "Unclassified")

    def test_language_learning_not_ai(self):
        result = _cls(
            "The study on the effectiveness of language learning modules for pre-university students",
            "Education Journal",
            ["artificial intelligence"],
        )
        self.assertEqual(result["area"], "Unclassified")

    def test_network_meta_analysis_not_cs(self):
        result = _cls(
            "Network meta-analysis of lowering apolipoprotein B with mortality and cardiovascular outcomes",
            "European Heart Journal",
            ["computer science", "artificial intelligence"],
        )
        self.assertEqual(result["area"], "Unclassified")


class TestExceptionH_MedicalImaging(unittest.TestCase):
    def test_clinical_without_imaging_rejected(self):
        result = _cls(
            "Gold nanoparticles in triple-negative breast cancer therapeutics",
            "Cancer Nanotechnology",
            ["deep learning", "medical imaging"],
        )
        self.assertNotEqual(result["area"], "medical imaging")

    def test_imaging_plus_segmentation_accepted(self):
        result = _cls(
            "A deep learning approach for liver and tumor segmentation in CT images using ResUNet",
            "Bioengineering",
            ["computer science", "computer vision", "cybersecurity"],
        )
        # Scholar has computer vision (not medical imaging) — should match CV
        self.assertEqual(result["area"], "computer vision")

    def test_mri_segmentation_medical_imaging(self):
        result = _cls(
            "Automatic brain MRI tumor segmentation using convolutional neural networks",
            "Medical Image Analysis",
            ["medical imaging", "deep learning"],
        )
        self.assertIn(result["area"], {"medical imaging", "deep learning"})
        self.assertEqual(result["reason"], "MATCH")


class TestExceptionI_NoScholarHardcoding(unittest.TestCase):
    def test_same_logic_for_any_scholar_areas(self):
        title = "Energy-efficient fog computing for 6G-enabled massive IoT"
        r1 = _cls(title, "IEEE IoT Journal", ["internet of things", "wireless communications"])
        r2 = _cls(title, "IEEE IoT Journal", ["internet of things", "wireless communications"])
        self.assertEqual(r1["area"], r2["area"])
        self.assertNotEqual(r1["area"], "Unclassified")


class TestTieBreakSpecificity(unittest.TestCase):
    def test_prefer_deep_learning_over_ml_and_ai(self):
        result = _cls(
            "Novel deep learning architecture with residual blocks and attention gates",
            "ICML Workshop",
            ["artificial intelligence", "machine learning", "deep learning"],
        )
        self.assertEqual(result["area"], "deep learning")


class TestKeptAreaCounts(unittest.TestCase):
    def test_compute_kept_from_synthetic(self):
        rows = [
            {"SCHOLAR_ID": "1", "SCHOLAR_RESEARCH_AREAS": "AI | IoT"},
            {"SCHOLAR_ID": "2", "SCHOLAR_RESEARCH_AREAS": "artificial intelligence | ML"},
            {"SCHOLAR_ID": "3", "SCHOLAR_RESEARCH_AREAS": "Enterprise Resource Planning Implementation"},
        ]
        kept, area_scholars, _ = compute_kept_areas_from_rows(rows, min_scholars=2)
        self.assertIn("artificial intelligence", kept)
        self.assertNotIn("enterprise resource planning implementation", kept)
        self.assertEqual(len(area_scholars["artificial intelligence"]), 2)

    def test_always_keep_areas(self):
        rows = [
            {"SCHOLAR_ID": "1", "SCHOLAR_RESEARCH_AREAS": "Medicine"},
            {"SCHOLAR_ID": "2", "SCHOLAR_RESEARCH_AREAS": "AI"},
            {"SCHOLAR_ID": "3", "SCHOLAR_RESEARCH_AREAS": "artificial intelligence"},
        ]
        kept, _, _ = compute_kept_areas_from_rows(
            rows, min_scholars=2, always_keep=["medicine"]
        )
        self.assertIn("medicine", kept)
        self.assertIn("artificial intelligence", kept)


class TestBagsSize(unittest.TestCase):
    def test_keyword_bag_sizes(self):
        for area, words in BAGS.items():
            n = len(words)
            self.assertGreaterEqual(n, 25, msg=f"{area} has {n}")
            self.assertLessEqual(n, 35, msg=f"{area} has {n}")
            self.assertEqual(
                len(set(w.lower().strip() for w in words)), n, msg=area
            )


if __name__ == "__main__":
    unittest.main()
