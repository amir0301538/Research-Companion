"""API tests with FastAPI TestClient."""

from __future__ import annotations

import json
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]


class TestAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        # Ensure kept_areas.json exists for API startup.
        kept_path = ROOT / "kept_areas.json"
        if not kept_path.exists():
            bags = json.loads((ROOT / "bags_of_words.json").read_text(encoding="utf-8"))
            kept_path.write_text(
                json.dumps({"kept_areas": list(bags.keys()), "scholar_counts": {}}, indent=2),
                encoding="utf-8",
            )
        from api import app, ensure_loaded_for_tests

        ensure_loaded_for_tests()
        cls.client = TestClient(app)

    def test_health(self) -> None:
        r = self.client.get("/health")
        self.assertEqual(r.status_code, 200)
        body = r.json()
        self.assertEqual(body["status"], "ok")
        self.assertGreater(body["kept_areas"], 0)
        self.assertGreater(body["bags_loaded"], 0)

    def test_classify(self) -> None:
        r = self.client.post(
            "/classify",
            json={
                "title": "Deep learning for intrusion detection in IoT networks",
                "research_areas": "A.I | Deep Learning | IoT | Network Security",
                "publication_id": "pub-1",
            },
        )
        self.assertEqual(r.status_code, 200)
        body = r.json()
        self.assertEqual(body["publication_id"], "pub-1")
        self.assertIn("area", body)
        self.assertIn("score", body)
        self.assertIn("matched_words", body)
        self.assertIn("reason", body)
        self.assertNotEqual(body["area"], "Unclassified")

    def test_classify_title_and_areas_only(self) -> None:
        """Swagger-style minimal body: title + research_areas only."""
        r = self.client.post(
            "/classify",
            json={
                "title": "Deep learning for intrusion detection in IoT networks",
                "research_areas": (
                    "artificial intelligence | deep learning | "
                    "internet of things | cybersecurity"
                ),
            },
        )
        self.assertEqual(r.status_code, 200)
        body = r.json()
        self.assertIsNone(body["publication_id"])
        self.assertNotEqual(body["area"], "Unclassified")
        self.assertEqual(body["reason"], "MATCH")

    def test_classify_ignores_venue(self) -> None:
        payload = {
            "title": "Deep learning for intrusion detection in IoT networks",
            "research_areas": "deep learning | internet of things",
        }
        without = self.client.post("/classify", json=payload).json()
        with_venue = self.client.post(
            "/classify",
            json={**payload, "venue": "IEEE Access cybersecurity cryptography"},
        ).json()
        self.assertEqual(without["area"], with_venue["area"])
        self.assertEqual(without["score"], with_venue["score"])
        self.assertEqual(without["matched_words"], with_venue["matched_words"])

    def test_classify_raw_areas_string(self) -> None:
        r = self.client.post(
            "/classify",
            json={
                "title": "Callus induction and regeneration of plants from anthers of rapeseed",
                "research_areas": "IoT | Wireless Communications",
            },
        )
        self.assertEqual(r.status_code, 200)
        body = r.json()
        self.assertEqual(body["area"], "Unclassified")
        self.assertEqual(body["reason"], "NO_MATCH")

    def test_classify_batch(self) -> None:
        r = self.client.post(
            "/classify/batch",
            json={
                "items": [
                    {
                        "title": "Machine learning based activity learning for behavioral contexts in Internet of Things",
                        "research_areas": "artificial intelligence | machine learning",
                        "publication_id": "a",
                    },
                    {
                        "title": "Duration of antibiotics in complicated appendicitis",
                        "research_areas": "AI",
                    },
                ]
            },
        )
        self.assertEqual(r.status_code, 200)
        body = r.json()
        self.assertEqual(len(body), 2)
        self.assertEqual(body[0]["publication_id"], "a")
        self.assertIsNone(body[1]["publication_id"])
        self.assertEqual(body[1]["area"], "Unclassified")


if __name__ == "__main__":
    unittest.main()
