import argparse
import json
import sys
from datetime import date

from pydantic import ValidationError

from .rag import Query, TrafficRules


def main():
    parser = argparse.ArgumentParser(description="Ask about the Indian traffic rules covered by NyayaGuide.")
    parser.add_argument("question", nargs="?")
    parser.add_argument("--language", choices=["auto", "en", "hi", "hinglish"], default="auto")
    parser.add_argument("--date", type=date.fromisoformat)
    parser.add_argument("--document-format", choices=["digital_validated", "digital_unconfirmed", "physical"])
    parser.add_argument("--index", action="store_true", help="Prepare the local Chroma index.")
    parser.add_argument("--evidence-only", action="store_true", help="Skip the local language model.")
    args = parser.parse_args()
    if args.index:
        corpus = TrafficRules()
        print(f"Indexed {len(corpus.passages)} passages.")
        return
    try:
        query = Query(question=args.question or "", language=args.language,
                      incident_date=args.date, document_format=args.document_format)
    except ValidationError as error:
        parser.error(error.errors(include_url=False)[0]["msg"])
    sys.stdout.reconfigure(encoding="utf-8")
    result = TrafficRules().answer(query, use_model=not args.evidence_only)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
