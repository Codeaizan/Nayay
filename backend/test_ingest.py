import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

from pypdf import PdfWriter
from pypdf.generic import DecodedStreamObject, DictionaryObject, NameObject

from .ingest import chunk_text, extract, publish
from .rag import CORPUS_DIR, Query, TrafficRules


class IngestionTests(unittest.TestCase):
    def test_pdf_keeps_body_page_and_skips_unselected_pages(self):
        with TemporaryDirectory() as directory:
            path = Path(directory) / "source.pdf"
            writer = PdfWriter()
            writer.add_blank_page(width=595, height=842)
            page = writer.add_blank_page(width=595, height=842)
            font = DictionaryObject({
                NameObject("/Type"): NameObject("/Font"),
                NameObject("/Subtype"): NameObject("/Type1"),
                NameObject("/BaseFont"): NameObject("/Helvetica"),
            })
            page[NameObject("/Resources")] = DictionaryObject({
                NameObject("/Font"): DictionaryObject({NameObject("/F1"): font}),
            })
            stream = DecodedStreamObject()
            stream.set_data(b"BT /F1 12 Tf 40 760 Td (777. Sample provision. Sample body.) Tj ET")
            page[NameObject("/Contents")] = stream
            writer.write(path)
            self.assertEqual(extract(path, 2, 2)["777"]["page"], 2)
            self.assertIn("Sample body.", extract(path, 2, 2)["777"]["text"])
            with self.assertRaisesRegex(ValueError, "no extractable text"):
                extract(path, 1, 1)

    def test_extraction_chunking_and_approved_retrieval(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            document = root / "source.txt"
            document.write_text(
                "777. Sample heading. —" + "Sample provision body for a public road. " * 80
                + "\n778. Pending heading. —This provision has no approval.",
                encoding="utf-8",
            )
            sections = extract(document)
            self.assertEqual(set(sections), {"777", "778"})
            for section in sections.values():
                section["chunks"] = chunk_text(section.pop("text"), 180, 30)
            self.assertGreater(len(sections["777"]["chunks"]), 1)
            self.assertTrue(all(len(chunk["text"]) <= 180 for chunk in sections["777"]["chunks"]))
            draft = {"sha256": hashlib.sha256(document.read_bytes()).hexdigest(), "sections": sections}
            review = {
                "sha256": draft["sha256"], "slug": "test-source", "kind": "section",
                "url": "https://www.indiacode.nic.in/fixture", "instrument": "Test fixture",
                "approved": {"777": {
                    "reviewed": True, "effective_from": "2024-01-01", "en": "Example only.",
                    "hi": "उदाहरण।", "hinglish": "Sirf example.", "aliases": ["sample road provision"],
                }},
            }
            with self.assertRaisesRegex(ValueError, "exact source"):
                publish(draft, {**review, "sha256": "different"}, root)
            path, count, skipped = publish(draft, review, root)
            self.assertEqual((count, skipped), (1, []))
            imported = json.loads(path.read_text(encoding="utf-8"))
            original = imported[0]["id"]
            self.assertEqual(len(imported), 1)
            self.assertEqual(publish(draft, review, root), (None, 0, ["777"]))
            amended = {**review, "approved": {"777": {
                **review["approved"]["777"], "effective_from": "2025-01-01", "duplicate": "amend",
                "en": "Example amendment.", "hi": "संशोधन।", "hinglish": "Example amendment.",
            }}}
            self.assertEqual(publish(draft, amended, root), (None, 0, ["777"]))
            revision = {**draft, "sections": {**sections, "777": {
                **sections["777"], "chunks": chunk_text("This is the formally amended provision."),
            }}}
            revised_path, count, _ = publish(revision, amended, root)
            self.assertEqual(count, 1)
            revised = json.loads(revised_path.read_text(encoding="utf-8"))[0]
            self.assertEqual(revised["supersedes"], [original])
            for file in CORPUS_DIR.glob("*.json"):
                if file.name != "official-editions.json":
                    (root / file.name).write_bytes(file.read_bytes())
            with patch("backend.rag.CORPUS_DIR", root):
                engine = TrafficRules()
                for question in ("Explain Section 777", "What is the sample road provision?"):
                    result = engine.answer(Query(question=question, incident_date="2024-08-15"), use_model=False)
                    self.assertEqual([source["id"] for source in result["sources"]], [original])
                self.assertEqual(engine.passages[original]["effective_to"], "2024-12-31")
                result = engine.answer(Query(question="Explain Section 777", incident_date="2025-01-01"), use_model=False)
                self.assertEqual([source["id"] for source in result["sources"]], [revised["id"]])
                pending = engine.answer(Query(question="Explain Section 778"), use_model=False)
                self.assertEqual(pending["status"], "insufficient_evidence")
