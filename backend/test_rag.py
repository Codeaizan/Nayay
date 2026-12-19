import io
import json
import unittest
from datetime import date
from unittest.mock import patch

from .rag import Query, TrafficRules, model_order
from .traffic import ADVISORY, HELMET, LICENCE, PRODUCTION, SEAT_BELT, SEAT_BELT_ACT, SEIZURE, VALIDATION


class TrafficRulesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.corpus = TrafficRules()

    def ask(self, question, **context):
        return self.corpus.answer(Query(question=question, **context), use_model=False)

    def test_digilocker_has_app_and_current_rule_sources(self):
        question = "Can I show my driving licence in DigiLocker?"
        self.assertIn(ADVISORY, self.corpus.retrieve(question, date(2024, 1, 1)))
        result = self.ask(question)
        self.assertEqual(result["status"], "answered")
        self.assertEqual({item["id"] for item in result["sources"]}, {ADVISORY, PRODUCTION, VALIDATION})
        self.assertNotIn(PRODUCTION, self.corpus.retrieve(question, date(2019, 1, 1)))

    def test_incident_clarification_and_resubmission(self):
        question = "Traffic police took my driving licence. What rule applies?"
        clarification = self.ask(question)
        self.assertEqual(clarification["missing"], ["incident_date", "document_format"])
        self.assertFalse(clarification["sources"])

        result = self.ask(question, incident_date="2024-08-15", document_format="digital_validated")
        self.assertEqual(result["status"], "answered")
        self.assertEqual(result["as_of"], "2024-08-15")
        self.assertEqual({item["id"] for item in result["sources"]}, {SEIZURE, VALIDATION})

    def test_unsupported_questions_do_not_return_unrelated_citations(self):
        for question in (
            "What is the fine for jumping a red light?",
            "Can my landlord withhold the deposit?",
            "What does Section 177 say about a driving licence?",
            "क्या ट्रैफिक पुलिस चालान कर सकती है?",
        ):
            with self.subTest(question=question):
                result = self.ask(question)
                self.assertEqual(result["status"], "insufficient_evidence")
                self.assertFalse(result["sources"])

    def test_quoted_section_is_included_and_hindi_summaries_are_used(self):
        self.assertIn(LICENCE, [source["id"] for source in self.ask(
            "Explain Section 130 and Rule 139"
        )["sources"]])
        result = self.ask("क्या मैं डिजीलॉकर में अपना ड्राइविंग लाइसेंस दिखा सकता हूँ?", language="hi")
        self.assertEqual(result["status"], "answered")
        self.assertTrue(any("डिजीलॉकर" in source["summary"] for source in result["sources"]))

    def test_a_standalone_screenshot_is_not_confirmed(self):
        result = self.ask("Can I show a screenshot of my driving licence to traffic police?")
        self.assertEqual(result["status"], "answered")
        self.assertIn("do not establish", result["message"])
        self.assertTrue(result["sources"])

    def test_digilocker_hinglish_input_and_default_answer(self):
        result = self.ask("Kya DigiLocker mein driving license dikha sakta hu?")
        self.assertEqual(result["status"], "answered")
        self.assertEqual(result["language"], "hinglish")
        self.assertEqual({source["id"] for source in result["sources"]}, {ADVISORY, PRODUCTION, VALIDATION})
        self.assertTrue(any("ke mutabik" in item["summary"] for item in result["sources"]))

    def test_same_rear_seat_belt_rules_in_three_languages(self):
        for question, language in (
            ("Do adults in the back seat need to buckle up?", "en"),
            ("Are rear seat belts mandatory?", "en"),
            ("क्या पिछली सीट पर सीट बेल्ट पहननी पड़ती है?", "hi"),
            ("Car ki pichhe wali seat par belt lagani zaroori hai kya?", "hinglish"),
        ):
            with self.subTest(question=question):
                result = self.ask(question)
                self.assertEqual(result["status"], "answered")
                self.assertEqual(result["language"], language)
                self.assertEqual({source["id"] for source in result["sources"]}, {SEAT_BELT, SEAT_BELT_ACT})

    def test_helmet_answers_include_the_turban_exception(self):
        result = self.ask("Scooty pe piche baithne wale ko bhi helmat pehenna zaruri hai kya?")
        self.assertEqual(result["status"], "answered")
        self.assertEqual(result["language"], "hinglish")
        self.assertEqual([item["id"] for item in result["sources"]], [HELMET])
        self.assertIn("pagdi pehne hue Sikh", result["sources"][0]["summary"])

    def test_hinglish_choice_and_incident_context(self):
        result = self.ask("Traffic police ne mera licence jabt kiya, ab kaunsa rule lagu hai?")
        self.assertEqual(result["language"], "hinglish")
        self.assertEqual(result["status"], "needs_context")
        self.assertEqual(result["missing"], ["incident_date", "document_format"])
        english = self.ask("Kya helmet pehenna zaroori hai?", language="en")
        self.assertEqual(english["language"], "en")
        self.assertIn("requires motorcycle drivers", english["sources"][0]["summary"])
        roman = self.ask("Do people in the rear seat have to wear a seat belt?", language="hinglish")
        self.assertEqual(roman["language"], "hinglish")
        self.assertTrue(any("gaadi" in source["summary"] for source in roman["sources"]))

    def test_unsupported_safety_cases_have_no_substituted_citations(self):
        for question in (
            "How much is the helmet fine?",
            "How many passengers can I carry on a school bus?",
            "Kya bacche ko motorcycle par helmet chahiye?",
            "Do kids need to wear a seat belt?",
            "क्या बच्चे को कार में सीट बेल्ट पहननी चाहिए?",
            "What does Rule 138(7) say about helmets?",
            "What helmet do I need for a bicycle?",
        ):
            with self.subTest(question=question):
                result = self.ask(question)
                self.assertEqual(result["status"], "insufficient_evidence")
                self.assertFalse(result["sources"])

    def test_exact_rear_seat_rule_and_historical_helmet_version(self):
        result = self.ask("Dhara 129 aur Rule 138(3) kya kehte hain?")
        self.assertEqual(result["status"], "answered")
        self.assertEqual({source["id"] for source in result["sources"]}, {HELMET, SEAT_BELT})
        historical = self.ask("Was a motorcycle helmet needed in January 2022?", incident_date="2022-01-15")
        self.assertEqual(historical["status"], "insufficient_evidence")
        self.assertFalse(historical["sources"])

    def test_model_cannot_inject_or_remove_citations(self):
        query = Query(question="Can I show my driving licence on my phone?")
        required = [PRODUCTION, VALIDATION]
        evidence = {key: self.corpus.passages[key] for key in [*required, LICENCE]}
        with patch.dict("os.environ", {"NYAYA_OLLAMA_DISABLED": "0"}):
            for ids, expected in (
                ([2, 1, 3], ([VALIDATION, PRODUCTION, LICENCE], "model", None)),
                ([1, 99], (required, "evidence", None)),
                ([1, 1], (required, "evidence", None)),
                ([1, 3], (required, "evidence", None)),
            ):
                with self.subTest(ids=ids):
                    completion = json.dumps({"message": {"content": json.dumps({"ordered_ids": ids, "lead_id": 0})}})
                    with patch("backend.rag.urlopen", return_value=io.BytesIO(completion.encode())):
                        self.assertEqual(model_order(query, required, evidence), expected)

    def test_expanded_coverage_and_previously_missed_paraphrase(self):
        for question, expected in (
            ("How many pillion passengers can I carry?", "mva-128"),
            ("Scooty par teen log baith sakte hain kya?", "mva-128"),
            ("क्या मोटरसाइकिल पर तीन लोग बैठ सकते हैं?", "mva-128"),
            ("Can I drive a car without registration?", "mva-39"),
            ("क्या तृतीय-पक्ष बीमा ज़रूरी है?", "mva-146"),
            ("Gaadi ka beema chahiye kya?", "mva-146"),
            ("Must a motorcyclist protect their head?", HELMET),
        ):
            with self.subTest(question=question):
                result = self.ask(question)
                self.assertEqual(result["status"], "answered")
                self.assertEqual([source["id"] for source in result["sources"]], [expected])
        for question in ("Is a helmet required for cricket?", "Do I need a seat belt on an airplane?",
                         "What about a helmet in France?", "Show my current challan amount"):
            with self.subTest(question=question):
                self.assertEqual(self.ask(question)["status"], "insufficient_evidence")

    def test_verified_lead_uses_only_approved_text_and_retains_source(self):
        query = Query(question="Scooty par teen log baith sakte hain kya?")
        passage = self.corpus.passages["mva-128"]
        for lead, extra in ((1, {}), (999, {}), (1, {"text": "Invented claim"})):
            completion = {"message": {"content": json.dumps({"ordered_ids": [1], "lead_id": lead, **extra})}}
            with self.subTest(lead=lead, extra=extra), patch.dict("os.environ", {"NYAYA_OLLAMA_DISABLED": "0"}), \
                    patch("backend.rag.urlopen", return_value=io.BytesIO(json.dumps(completion).encode())):
                result = self.corpus.answer(query)
            self.assertEqual(result["sources"][0]["id"], "mva-128")
            if lead == 1 and not extra:
                self.assertEqual(result["explanation"], {
                    "source_id": "mva-128", "text": passage["explanations"][0]["hinglish"],
                })
            else:
                self.assertIsNone(result["explanation"])
                self.assertEqual(result["mode"], "evidence")

    def test_state_and_union_territory_references_stay_in_scope(self):
        for question, expected in (
            ("Explain Rule 108 in Delhi", "dmvr-108"),
            ("Explain Rule 222 in Maharashtra", "mmvr-222"),
            ("Explain Rule 380 in Tamil Nadu", "tnmvr-380"),
        ):
            result = self.ask(question)
            self.assertEqual([source["id"] for source in result["sources"]], [expected])
        for question in ("Explain Rule 222 in Delhi", "Explain Rule 380", "Explain Rule 108 in Goa"):
            self.assertEqual(self.ask(question)["status"], "insufficient_evidence")

    def test_official_edition_has_a_citation_without_certifying_validity(self):
        for question, source_id in (
            ("Explain Regulation 6", "edition-driving3-6"),
            ("Explain Rule 4 in Haryana", "edition-haryana-4"),
            ("Explain Rule 192 in Himachal Pradesh", "edition-hp-192"),
            ("Explain Rule 8.1 in Rajasthan", "edition-rmvr-8-1"),
        ):
            result = self.ask(question)
            self.assertIsNone(result["as_of"])
            self.assertEqual([row["id"] for row in result["sources"]], [source_id])
            self.assertTrue(result["sources"][0]["snapshot_only"])
        amended = self.ask("What does Regulation 37 of the Driving Regulations, 2017 say?")
        self.assertEqual([row["id"] for row in amended["sources"]], ["mvdr-37"])
        self.assertFalse(amended["sources"][0].get("snapshot_only", False))
