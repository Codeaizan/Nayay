"""Map supported question topics and explicit citations to indexed provisions."""

import re
from dataclasses import dataclass


PRODUCTION = "cmvr-139-production"
VALIDATION = "cmvr-139-validation"
SEIZURE = "cmvr-139a-seizure"
ADVISORY = "morth-electronic-documents-advisory"
LICENCE = "mva-130-licence"
ISSUED = "digilocker-issued-documents"
HELMET = "mva-129-helmet"
SEAT_BELT = "cmvr-138-3-seat-belt"
SEAT_BELT_ACT = "mva-194b-1-seat-belt"
REGISTRATION = "mva-39"
PILLION = "mva-128"
INSURANCE = "mva-146"

REFERENCES = {
    ("rule", "139", ""): (PRODUCTION, VALIDATION),
    ("rule", "139", "1"): (PRODUCTION, VALIDATION),
    ("rule", "139a", ""): (SEIZURE, VALIDATION),
    ("rule", "139a", "1"): (SEIZURE, VALIDATION),
    ("rule", "139a", "2"): (SEIZURE, VALIDATION),
    ("rule", "139a", "3"): (SEIZURE, VALIDATION),
    ("rule", "138", "3"): (SEAT_BELT,),
    ("section", "130", ""): (LICENCE,),
    ("section", "130", "1"): (LICENCE,),
    ("section", "129", ""): (HELMET,),
    ("section", "194b", ""): (SEAT_BELT_ACT,),
    ("section", "194b", "1"): (SEAT_BELT_ACT,),
    ("section", "39", ""): (REGISTRATION,),
    ("section", "128", ""): (PILLION,),
    ("section", "128", "1"): (PILLION,),
    ("section", "146", ""): (INSURANCE,),
    ("section", "146", "1"): (INSURANCE,),
}
TOPICS = (
    (r"\b(helmets?|headgear|head protection|protect (?:their|my|your|the) head)\b", (HELMET,)),
    (r"\b(seat[ -]?belts?|safety belts?|buckle up|(?:rear|back)(?: seats?)?.*\bbelts?)\b",
     (SEAT_BELT, SEAT_BELT_ACT)),
    (r"\b(triple riding|triple seat|pillion passengers?|pillion limit|passenger limit|"
     r"(?:two|three|[23]) (?:people|persons?|passengers?|riders?))\b", (PILLION,)),
    (r"\b(unregistered|number plate|registration (?:mark|required|mandatory)|"
     r"(?:need|require\w*|without|compulsory|mandatory)\b.{0,30}\b(?:vehicle )?registration)\b", (REGISTRATION,)),
    (r"\b(third[ -]party insurance|uninsured|(?:car|motorcycle|vehicle|motor) insurance|"
     r"driv\w*\b.{0,30}\bwithout insurance)\b", (INSURANCE,)),
)
OUTSIDE_SCOPE = re.compile(
    r"\b(fines?|penalt\w*|rupees?|inr|red light|speeding|tenan\w*|foreign|overseas|"
    r"united kingdom|united states|pakistan|nepal|bangladesh|sri lanka|usa|uk|canada|"
    r"france|germany|australia|china|japan|dubai|uae|singapore|europe|"
    r"renew\w*|expired|apply|application|"
    r"eligibility|disqualif\w*|suspend\w*|appeal|complaint|contest|court|bribe|"
    r"new amendment|latest amendment|challan (?:amount|status|check)|"
    r"(?:check|look up|track|pay|show)\b.{0,20}\b(?:my|pending|outstanding)\b.{0,20}\bchallan|"
    r"how (?:much|many)\b.*\bchallan|challan\b.*\bkitn\w*|"
    r"how to (?:get|download|fetch|upload|obtain))\b|[₹$£€]"
)
NON_ROAD = re.compile(r"\b(cricket|baseball|football|rugby|skiing|construction site|"
                      r"aircraft|airplanes?|aeroplanes?|flight|helicopter|roller coaster)\b")
MOTORCYCLE = re.compile(r"\b(motorcycles?|motorcyclists?|motorbikes?|scooters?|two[ -]wheelers?|pillion|triple riding)\b")
UNSUPPORTED_SAFETY = re.compile(
    r"\b(child|children|kids?|baby|infant|toddler|bicycle|cycling|e[- ]?bike|"
    r"electric (?:bike|scooter|cycle)|school bus|child restraint|ansi|snell|"
    r"side[- ]facing|rear[- ]facing|electric vehicle exemption|buses|bus|"
    r"belt reminders?|seat belt alarms?|helmet brands?)\b|\b[0-4][ -]?(?:saal|years?)\b"
)
PAST_INCIDENT = re.compile(
    r"\b(took|asked me|stopped me|was stopped|was seized|was confiscated|"
    r"seized my|confiscated my|wouldn't accept|refused|happened|yesterday|last week)\b"
)


@dataclass
class EvidencePlan:
    required: list[str]
    optional: list[str]
    seizure: bool
    personal_copy: bool


def plan_evidence(text: str, references=None, aliases=(), *, central=True) -> EvidencePlan | None:
    if OUTSIDE_SCOPE.search(text) or NON_ROAD.search(text):
        return None

    references = REFERENCES if references is None else references
    required = []
    for kind, number, subsection in re.findall(
        r"\b(rule|section|regulation|r\.|s\.)\s*(\d+(?:\.\d+)?[a-z]?)\b(?:\s*\(\s*(\d+)\s*\))?", text,
    ):
        provision = references.get(({"r.": "rule", "s.": "section"}.get(kind, kind), number, subsection))
        if provision is None:
            return None
        required.extend(provision)
    for phrase, passage_id in aliases:
        if re.search(rf"(?<!\w){re.escape(phrase)}(?!\w)", text):
            required.append(passage_id)
    if not central:
        return EvidencePlan(list(dict.fromkeys(required)), [], False, False) if required else None
    for pattern, passages in TOPICS:
        if re.search(pattern, text):
            if passages == (PILLION,) and (not MOTORCYCLE.search(text) or HELMET in required):
                continue
            if passages == (HELMET,) and not MOTORCYCLE.search(text) and not re.search(r"\bhelmets?\b", text):
                continue
            if passages == (INSURANCE,) and re.search(r"\b(health|life|travel|comprehensive|claim|settlement)\b", text):
                return None
            required.extend(passages)
    if set(required) & {HELMET, PILLION, SEAT_BELT, SEAT_BELT_ACT} and UNSUPPORTED_SAFETY.search(text):
        return None

    app = bool(re.search(r"\b(digi\s*locker|m\s*parivahan)\b", text))
    digital = bool(re.search(r"\b(digital|electronic|online|screenshot|phone|mobile|soft copy|photo|pdf|upload\w*|scan\w*)\b", text))
    document = bool(re.search(r"\b(licen[cs]e|rc|registration|puc|pollution|insurance|permit|fitness|documents?)\b", text))
    showing = bool(re.search(r"\b(show\w*|produc\w*|carry|carrying|accept\w*|demand\w*|present\w*|inspection|traffic stop|pulled over|asked me|hard copy|physical copy)\b", text))
    is_traffic = bool(re.search(r"\b(traffic|driving|driver|vehicle|licen[cs]e|rc|puc|roadside|motor|police)\b", text))
    app_definition = app and not is_traffic and bool(re.search(r"\b(what is|what's|define|explain)\b", text))
    seizure = SEIZURE in required or (
        document and is_traffic and bool(re.search(r"\b(seiz\w*|impound\w*|confiscat\w*|took|taken|keep|kept)\b", text))
    )
    document_question = app and is_traffic or document and is_traffic and (digital or showing or seizure)
    if seizure:
        required.extend([SEIZURE, VALIDATION])
    elif document_question and not ({LICENCE, PRODUCTION} & set(required)):
        required.extend([PRODUCTION, VALIDATION])

    optional = []
    personal_copy = (document_question or app_definition) and bool(re.search(r"\b(screenshot|photo|upload\w*|scan\w*)\b", text))
    if personal_copy:
        required.append(ISSUED)
    if app and (document_question or app_definition):
        required.append(ADVISORY)
        optional.append(ISSUED)
    if document_question and showing and not seizure and "licence" in text:
        optional.append(LICENCE)
    if not required:
        return None
    return EvidencePlan(list(dict.fromkeys(required)), optional, seizure, personal_copy)
