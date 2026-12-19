"""Extract numbered provisions for review and publish approved traffic records."""

import argparse
import hashlib
import json
import re
from datetime import date
from pathlib import Path
from secrets import token_hex
from tempfile import NamedTemporaryFile
from urllib.parse import urldefrag, urlparse

from .legal import CENTRAL, JURISDICTIONS, active, apply_supersessions, identity

CORPUS = Path(__file__).with_name("data")
HEADING = re.compile(
    r"^\s*(?:#{1,6}\s+)?(?:(?:section|rule)\s+)?(\d{1,3}(?:\.\d{1,3})?[a-z]?)\.\s+"
    r"([^\n—]{3,160}?)(?:\s*[.—]+\s*(.*)|\s*)$", re.I,
)


def read_pages(path, first, last):
    if path.suffix.lower() == ".pdf":
        from pypdf import PdfReader

        pages = PdfReader(path).pages
        if not 1 <= first <= (last or len(pages)) <= len(pages):
            raise ValueError("Invalid PDF page range.")
        for number in range(first, (last or len(pages)) + 1):
            raw = pages[number - 1].extract_text()
            if not raw or not raw.strip():
                raise ValueError(f"Page {number} has no extractable text. OCR it before ingestion.")
            yield number, raw
    elif path.suffix.lower() in {".txt", ".md"} and first == 1 and last is None:
        yield None, path.read_text(encoding="utf-8-sig")
    else:
        raise ValueError("Use text, Markdown, or a text-based PDF. Page ranges are for PDFs.")


def extract(path, first=1, last=None, default_kind=None):
    """Keep numbered provision boundaries and retain the page where each starts."""
    current = None
    sections = {}
    for page, raw in read_pages(path, first, last):
        for line in raw.splitlines():
            prefix = re.match(r"^\s*(?:#{1,6}\s+)?(section|rule|regulation)\s+", line, re.I)
            heading = HEADING.fullmatch(line[prefix.end():] if prefix else line)
            if heading:
                number, title, body = heading.groups()
                number = number.lower()
                kind = prefix[1].lower() if prefix else default_kind
                key = f"{kind}:{number}" if default_kind else number
                if key in sections:
                    raise ValueError(f"Repeated heading {key}. Select the body pages or extract instruments separately.")
                current = sections[key] = {"title": title.strip(), "page": page, "lines": [body or ""]}
            elif current is not None and line.strip():
                current["lines"].append(line.strip())
    for row in sections.values():
        row["text"] = " ".join(" ".join(row.pop("lines")).split())
    if not sections or any(not row["text"] for row in sections.values()):
        raise ValueError("Could not extract provision bodies. Exclude contents pages or format the text with numbered headings.")
    return sections


def chunk_text(text, max_chars=850, overlap=140):
    """Split long provisions at word boundaries with bounded context overlap."""
    if not 0 <= overlap < max_chars // 2:
        raise ValueError("Overlap must be less than half the chunk size.")
    start = 0
    chunks = []
    while start < len(text):
        end = min(start + max_chars, len(text))
        if end < len(text):
            boundary = text.rfind(" ", start + max_chars // 2, end)
            if boundary != -1:
                end = boundary
        chunks.append({"start": start, "end": end, "text": text[start:end].strip()})
        if end == len(text):
            break
        start = end - overlap
        if start > 0 and text[start - 1] != " ":
            boundary = text.find(" ", start, end)
            start = boundary + 1 if boundary != -1 else end
    return chunks


def write_json(path, payload):
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            json.dump(payload, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
        except BaseException:
            handle.close()
            temporary.unlink()
            raise
    try:
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def publish(draft, review, destination):
    source_url = review["url"]
    parsed = urlparse(source_url)
    if (parsed.scheme != "https" or not parsed.hostname or
        not parsed.hostname.endswith((".gov.in", ".nic.in")) or parsed.username or parsed.password):
        raise ValueError("Supply an HTTPS citation URL on an official source host.")
    slug = review["slug"]
    kind = review["kind"]
    if not re.fullmatch(r"[a-z][a-z0-9-]{0,79}", slug) or kind not in {"section", "rule", "regulation"}:
        raise ValueError("Invalid document slug or provision kind.")
    if review["sha256"] != draft["sha256"]:
        raise ValueError("The review must refer to this exact source file hash.")
    jurisdiction = review.get("jurisdiction", CENTRAL)
    if jurisdiction not in JURISDICTIONS:
        raise ValueError("Unknown jurisdiction.")
    existing = read_records(destination)
    apply_supersessions(existing)
    rows = []
    skipped = []
    for key, approval in review["approved"].items():
        if approval.get("reviewed") is not True:
            raise ValueError(f"Provision {key} needs explicit approval.")
        item = draft["sections"][key]
        provision_kind, number = key.split(":") if ":" in key else (kind, key)
        if provision_kind not in {"section", "rule", "regulation"} or not re.fullmatch(r"\d{1,3}(?:\.\d{1,3})?[a-z]?", number):
            raise ValueError("Invalid provision reference.")
        instrument = approval.get("instrument", review["instrument"]).strip()
        if not instrument:
            raise ValueError("An official instrument title is required.")
        start = date.fromisoformat(approval["effective_from"])
        end = date.fromisoformat(approval["effective_to"]) if approval.get("effective_to") else None
        if end and end < start:
            raise ValueError(f"Inverted effective dates for {number}.")
        summaries = {lang: approval[lang].strip() for lang in ("en", "hi", "hinglish")}
        if not all(summaries.values()):
            raise ValueError(f"Provision {number} requires all three summaries.")
        page = item["page"]
        aliases = approval.get("aliases", [])
        if not isinstance(aliases, list) or any(not isinstance(term, str) or not term.strip() for term in aliases):
            raise ValueError("Aliases must be a list of non-empty phrases.")
        content_hash = hashlib.sha256(" ".join(chunk["text"] for chunk in item["chunks"]).encode()).hexdigest()
        row = {
            "id": f"{slug}-{provision_kind}-{number}-{start.isoformat()}-{token_hex(4)}",
            "jurisdiction": jurisdiction, "title": item["title"], "instrument": instrument,
            "citation": f"{instrument}, {provision_kind} {number}",
            "url": f"{urldefrag(source_url)[0]}#page={page}" if page else source_url,
            "effective_from": start.isoformat(), "effective_to": end.isoformat() if end else None,
            "excerpt": "", "search_terms": " ".join(aliases),
            "reference": [provision_kind, number, ""], "aliases": aliases, "source_sha256": draft["sha256"],
            "content_sha256": content_hash,
            "source_chunks": item["chunks"], **summaries,
        }
        matches = [old for old in existing + rows if not old.get("snapshot_only") and identity(old) == identity(row)]
        if any(old.get("content_sha256") == content_hash for old in matches):
            skipped.append(key)
            continue
        overlapping = [old for old in matches
                       if (old["effective_from"] or "0000-01-01") <= (row["effective_to"] or "9999-12-31")
                       and row["effective_from"] <= (old["effective_to"] or "9999-12-31")]
        policy = approval.get("duplicate", "skip")
        if policy not in {"skip", "amend"}:
            raise ValueError("Unknown duplicate policy.")
        if overlapping:
            if policy == "skip":
                skipped.append(key)
                continue
            if any(not active(old, row["effective_from"]) or row["effective_from"] <= (old["effective_from"] or "")
                   for old in overlapping):
                raise ValueError(f"Cannot supersede {key}. The amendment must start within and after the older version's start.")
            if any(old["effective_to"] and (not row["effective_to"] or row["effective_to"] > old["effective_to"])
                   for old in overlapping):
                raise ValueError(f"Cannot supersede {key} across a known expiry date.")
            row["supersedes"] = [old["id"] for old in overlapping]
        rows.append(row)
    if not review["approved"]:
        raise ValueError("No provisions approved.")
    path = destination / f"import-{slug}-{token_hex(8)}.json" if rows else None
    if path:
        write_json(path, rows)
    return path, len(rows), skipped


def read_records(destination):
    return [row for path in sorted(destination.glob("*.json"))
            for row in json.loads(path.read_text(encoding="utf-8"))]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    tasks = parser.add_subparsers(dest="task", required=True)
    prepare = tasks.add_parser("prepare", help="Extract and chunk a local official document for review.")
    prepare.add_argument("source", type=Path)
    prepare.add_argument("draft", type=Path)
    prepare.add_argument("--first-page", type=int, default=1)
    prepare.add_argument("--last-page", type=int)
    approve = tasks.add_parser("publish", help="Publish only approved provisions into the pilot corpus.")
    approve.add_argument("draft", type=Path)
    approve.add_argument("review", type=Path)
    args = parser.parse_args()
    try:
        if args.task == "prepare":
            sections = extract(args.source, args.first_page, args.last_page)
            for row in sections.values():
                row["chunks"] = chunk_text(row.pop("text"))
            write_json(args.draft, {"sha256": hashlib.sha256(args.source.read_bytes()).hexdigest(), "sections": sections})
            print(f"Prepared {len(sections)} provisions for review.")
        else:
            _, count, skipped = publish(*(json.loads(path.read_text(encoding="utf-8-sig")) for path in (args.draft, args.review)), CORPUS)
            print(f"Published {count}, skipped {len(skipped)}. Restart the API to load the updated corpus.")
    except (ValueError, OSError, KeyError, TypeError, ImportError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
