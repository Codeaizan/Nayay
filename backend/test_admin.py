import json
import secrets
import unittest
from pathlib import Path
from shutil import copy2
from tempfile import TemporaryDirectory
from unittest.mock import patch

from fastapi.testclient import TestClient
from pypdf import PdfWriter
from pypdf.generic import DecodedStreamObject, DictionaryObject, NameObject

from . import admin
from .admin_setup import password_hash
from .api import app
from .rag import CORPUS_DIR


class AdminTests(unittest.TestCase):
    def test_private_library_pdf_duplicate_and_live_reload(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            for file in CORPUS_DIR.glob("*.json"):
                if file.name != "official-editions.json":
                    copy2(file, root / file.name)
            key = secrets.token_urlsafe(24)
            username = "fixture-admin"
            password = secrets.token_urlsafe(24)
            salt = secrets.token_hex(16)
            auth = root / "auth.settings"
            auth.write_text(json.dumps({
                "key": key, "username": username, "salt": salt, "hash": password_hash(password, salt),
            }), encoding="utf-8")
            scoped = {"X-Nyaya-Admin-Key": key}
            writer = PdfWriter()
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
            stream.set_data(b"BT /F1 12 Tf 40 760 Td (Section 797. Test section. Approved fixture body.) Tj "
                            b"0 -20 Td (Rule 797. Test rule. Other fixture body.) Tj ET")
            page[NameObject("/Contents")] = stream
            pdf = root / "test.pdf"
            writer.write(pdf)
            with patch.object(admin, "SETTINGS", auth), patch.object(admin, "CORPUS", root), \
                    patch("backend.rag.CORPUS_DIR", root), TestClient(app) as client:
                self.assertEqual(client.get("/_corpus/gate").status_code, 404)
                self.assertEqual(client.get("/_corpus/library", headers=scoped).status_code, 401)
                attempt = client.post("/_corpus/login", headers=scoped, json={"username": username, "password": "wrong"})
                self.assertEqual(attempt.status_code, 401)
                login = client.post("/_corpus/login", headers=scoped, json={"username": username, "password": password})
                self.assertEqual(login.status_code, 200, login.text)
                session = scoped | {"Authorization": "Bearer " + login.json()["token"]}
                coverage = client.get("/_corpus/library", headers=session).json()["coverage"]
                self.assertEqual(len(coverage), 37)
                for expected in (2, 0):
                    draft = client.post("/_corpus/extract", headers=session, content=pdf.read_bytes()).json()
                    self.assertEqual([item["key"] for item in draft["provisions"]], ["section:797", "rule:797"])
                    approved = {item["key"]: {
                        "reviewed": True, "effective_from": "2024-01-01", "en": "Fixture only.",
                        "hi": "परीक्षण।", "hinglish": "Sirf test.", "aliases": [],
                    } for item in draft["provisions"]}
                    result = client.post("/_corpus/publish", headers=session, json={
                        "draftId": draft["draftId"], "slug": "fixture", "instrument": "Fixture traffic rules",
                        "jurisdiction": "Goa", "kind": "section",
                        "url": "https://www.indiacode.nic.in/test.pdf", "approved": approved,
                    })
                    self.assertEqual(result.status_code, 200, result.text)
                    self.assertEqual(result.json()["published"], expected)
                with patch.dict("os.environ", {"NYAYA_OLLAMA_DISABLED": "1"}):
                    result = client.post("/ask", json={"question": "Explain Rule 797 in Goa"})
                self.assertEqual(result.json()["sources"][0]["jurisdiction"], "Goa")
                self.assertEqual(client.post("/_corpus/logout", headers=session).status_code, 200)
                self.assertEqual(client.get("/_corpus/library", headers=session).status_code, 401)
