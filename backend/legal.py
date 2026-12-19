"""Jurisdiction, provision identity and validity helpers for the legal corpus."""

import re
from datetime import date, timedelta


CENTRAL = "India (central)"
STATES = (
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
)
TERRITORIES = (
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
)
JURISDICTIONS = (CENTRAL, *sorted((*STATES, *TERRITORIES)))
NAMES = {name.casefold(): name for name in JURISDICTIONS[1:]} | {
    "new delhi": "Delhi", "jammu & kashmir": "Jammu and Kashmir", "pondicherry": "Puducherry",
    "orissa": "Odisha", "दिल्ली": "Delhi", "महाराष्ट्र": "Maharashtra",
    "mumbai": "Maharashtra", "pune": "Maharashtra", "chennai": "Tamil Nadu",
    "bengaluru": "Karnataka", "bangalore": "Karnataka", "kolkata": "West Bengal",
    "hyderabad": "Telangana", "noida": "Uttar Pradesh", "gurugram": "Haryana",
}
LOCATION = re.compile(
    rf"(?<!\w)({'|'.join(map(re.escape, sorted(NAMES, key=len, reverse=True)))})(?!\w)", re.I,
)
REFERENCE = re.compile(r"\b(section|rule|regulation|s\.|r\.)\s*(\d{1,4}(?:\.\d{1,3})?[a-z]?)\s*(?:\((\d+[a-z]?)\))?", re.I)


def locations(question):
    return set(NAMES[match[0].casefold()] for match in LOCATION.finditer(question))


def instrument_key(instrument):
    key = re.sub(r"[^a-z0-9]+", "-", instrument.casefold()).strip("-")
    if key in {"the-motor-vehicles-act-1988", "motor-vehicle-act-1988"}:
        return "motor-vehicles-act-1988"
    if key == "the-central-motor-vehicles-rules-1989":
        return "central-motor-vehicles-rules-1989"
    return key


def identity(row):
    if "instrument" in row and "reference" in row:
        kind, number, _ = row["reference"]
        return row["jurisdiction"], instrument_key(row["instrument"]), kind, number
    citation = row["citation"]
    reference = REFERENCE.search(citation)
    if not reference:
        return row["jurisdiction"], instrument_key(citation), "guidance", ""
    kind, number, _ = reference.groups()
    instrument = citation[:reference.start()].strip(" ,")
    if instrument.endswith("proviso to"):
        instrument = instrument.removesuffix("proviso to").strip(" ,")
    return row["jurisdiction"], instrument_key(instrument), {"r.": "rule", "s.": "section"}.get(kind, kind), number.lower()


def active(row, day):
    return (row["effective_from"] or "0000-01-01") <= day <= (row["effective_to"] or "9999-12-31")


def apply_supersessions(rows):
    by_id = {row["id"]: row for row in rows}
    successors = {}
    for row in sorted(rows, key=lambda item: item["effective_from"] or ""):
        for previous_id in row.get("supersedes", []):
            previous = by_id.get(previous_id)
            if not previous or identity(row) != identity(previous) or previous_id in successors:
                raise ValueError("Invalid or conflicting provision revision.")
            start = row["effective_from"]
            if not start or start <= (previous["effective_from"] or "0000-01-01") or not active(previous, start):
                raise ValueError("Revision start must fall after the previous start and within its validity.")
            end = (date.fromisoformat(start) - timedelta(days=1)).isoformat()
            previous["effective_to"] = end
            successors[previous_id] = row["id"]
    return successors
