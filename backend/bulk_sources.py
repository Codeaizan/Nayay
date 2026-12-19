"""Index numbered provisions from official published editions without asserting legal currency."""

import argparse
import hashlib
import json
import logging
import re
import shutil
import subprocess
import unicodedata
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

from pypdf import PdfReader

from .ingest import CORPUS, chunk_text, read_records, write_json
from .legal import JURISDICTIONS, identity


NUMBER = r"(\d{1,3}(?:[A-Za-z]{1,3}|-[A-Za-z]{1,3})?)"
START = re.compile(rf"^(?:\d+\s*\[\s*)?{NUMBER}\s*([.:-])\s*(.*)$")
DELIMITER = re.compile(r"\.\s*[—–-]+\s*|\s*[—–]\s*|\s*:\s*[-–—]+\s*|\.\s*\(\d+\)|\s*\[Sections?\b[^]]*\]\.?\s*[-—–]*\s*", re.I)
BLOCK = re.compile(r"^(?:THE\s+)?(?:GAZETTE OF INDIA|CHAPTER\s+[IVXLCDM]+|PART\s+[IVXLCDM]+|\[R\.|Page\s+\d+)", re.I)
STOP = re.compile(r"^(?:(?:THE\s+)?(?:FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH) SCHEDULE|FORM\s+\d|SCHEDULES\s*$)", re.I)


def normalize_line(line):
    return " ".join(unicodedata.normalize("NFKC", line).split())


def pages(pdf, source):
    first = source.get("first", 1)
    last = source.get("last")
    if tool := shutil.which("pdftotext"):
        command = [tool, "-layout", "-enc", "UTF-8", "-f", str(first)]
        if last:
            command.extend(("-l", str(last)))
        result = subprocess.run([*command, str(pdf), "-"], capture_output=True, check=True, timeout=120)
        yield from enumerate(result.stdout.decode("utf-8").split("\f"), first)
        return
    document = PdfReader(pdf)
    for number in range(first, min(last or len(document.pages), len(document.pages)) + 1):
        yield number, document.pages[number - 1].extract_text(extraction_mode="layout") or ""


def headings(pdf, source):
    minimum, maximum = source["numbers"]
    current = None
    previous = (minimum - 1, "")
    provisions = {}
    for page, raw in pages(pdf, source):
        lines = [normalize_line(line) for line in raw.splitlines()]
        for position, line in enumerate(lines):
            if (not line or line.isdecimal() or BLOCK.match(line) or
                    source["instrument"].casefold() == line.casefold().removeprefix("the ")):
                continue
            if current and STOP.match(line) and re.fullmatch(r"[A-Z 0-9.()\-]+", line):
                current = None
                continue
            match = START.match(line)
            if match:
                number = match[1].replace("-", "").lower()
                serial = int(re.match(r"[0-9]+", number)[0])
                order = (serial, number[len(str(serial)):])
                rest = match[3]
                if not rest and position + 1 < len(lines):
                    rest = lines[position + 1]
                # Footnotes, form numbering and repeated contents tables are not provision headings.
                delimiter = DELIMITER.search(rest)
                if minimum <= serial <= maximum and order > previous and rest[:1].isupper() and delimiter:
                    title = rest[:delimiter.start()].strip(" .–—-[")
                    if 4 <= len(title) <= 155 and not title.lower().startswith(
                        ("substituted", "inserted", "deleted", "omitted", "vide", "added", "notified", "the words")
                    ):
                        body = rest[delimiter.end():].strip()
                        if rest[delimiter.start():delimiter.end()].rstrip().endswith(")") and "[" not in rest[delimiter.start():delimiter.end()]:
                            body = rest[delimiter.start()+1:].strip()
                        if rest == match[3]:
                            initial_body = [body] if body else []
                        else:
                            initial_body = []
                        current = {"number": number, "title": title, "page": page, "lines": initial_body}
                        provisions[number] = current
                        previous = order
                        continue
            if current and not re.match(r"^\d+\.\s*(?:Ins\.|Subs\.|Inserted\b|Substituted\b|Deleted\b|Omitted\b)", line, re.I):
                current["lines"].append(line)
    for item in provisions.values():
        text = " ".join(item.pop("lines"))
        if text.startswith(item["title"]):
            text = text[len(item["title"]):].lstrip(" .—–-")
        if len(text) >= 30:
            yield item, text


def record(source, item, body, source_hash):
    kind, number = source["kind"], item["number"]
    return {
        "id": f"edition-{source['key']}-{number}",
        "jurisdiction": source["jurisdiction"],
        "instrument": source["instrument"],
        "reference": [kind, number, ""],
        "citation": f"{source['instrument']}, {kind} {number}",
        "title": item["title"],
        "url": source["url"] + f"#page={item['page']}",
        "effective_from": None,
        "effective_to": None,
        "excerpt": " ".join(body.split()[:50]) + (" …" if len(body.split()) > 50 else ""),
        "source_chunks": chunk_text(body)[:12],
        "search_terms": item["title"],
        "en": item["title"],
        "hi": "प्रकाशित अंग्रेज़ी पाठ और आधिकारिक स्रोत नीचे दिए गए हैं।",
        "hinglish": "Published English text aur official source neeche diye gaye hain.",
        "source_sha256": source_hash,
        "snapshot_only": True,
    }


def extract_source(source, directory):
    logging.getLogger("pypdf").setLevel(logging.CRITICAL)
    file = directory / (source["key"] + ".pdf")
    payload = file.read_bytes()
    if not payload.startswith(b"%PDF-"):
        raise ValueError(f"{file.name} is not a PDF.")
    digest = hashlib.sha256(payload).hexdigest()
    return [record(source, item, body, digest) for item, body in headings(file, source)]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path)
    parser.add_argument("pdf_directory", type=Path)
    args = parser.parse_args()
    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    curated = {identity(row) for row in read_records(CORPUS) if not row.get("snapshot_only")}
    collected = set(curated)
    data = []
    with ProcessPoolExecutor(max_workers=4) as pool:
        tasks = []
        for source in manifest:
            host = urlsplit(source["url"])
            if (source["jurisdiction"] not in JURISDICTIONS or host.scheme != "https" or not host.hostname or
                    not host.hostname.endswith((".gov.in", ".nic.in")) or not re.fullmatch("[a-z0-9-]+", source["key"])):
                raise ValueError(f"Invalid source manifest entry: {source['key']}")
            tasks.append((source, pool.submit(extract_source, source, args.pdf_directory)))
        for source, task in tasks:
            rows = task.result()
            if len(rows) < source["min_expected"]:
                raise ValueError(f"{source['key']}: only {len(rows)} provisions extracted, below the checked threshold.")
            count = 0
            for row in rows:
                key = identity(row)
                if key not in collected:
                    collected.add(key)
                    data.append(row)
                    count += 1
            print(f"{source['jurisdiction']} | {source['key']} | extracted {len(rows)} | added {count}", flush=True)
    write_json(CORPUS / "official-editions.json", data)
    print(f"Published {len(data)} edition records.")


if __name__ == "__main__":
    main()
