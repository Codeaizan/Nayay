"""Private local endpoints used by the Next.js corpus dashboard."""

import hashlib
import hmac
import json
import re
import secrets
import time
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Lock

from fastapi import APIRouter, HTTPException, Request
from starlette.concurrency import run_in_threadpool

from .admin_setup import SETTINGS, password_hash
from .ingest import CORPUS, chunk_text, extract, publish
from .legal import CENTRAL, JURISDICTIONS, identity
from .rag import TrafficRules


router = APIRouter(prefix="/_corpus", include_in_schema=False)
LIMIT = 20 * 1024**2
SESSION_AGE = 8 * 60 * 60
DRAFT_AGE = 60 * 60
SOURCES = {
    CENTRAL: "https://www.indiacode.nic.in/handle/123456789/1798",
    "Delhi": "https://transport.delhi.gov.in/transport/acts-and-rules",
    "Maharashtra": "https://transport.maharashtra.gov.in/Site/Common/ViewPdfList.aspx?Doctype=4aedb1bd-9983-4096-baca-05ddace272b9",
    "Tamil Nadu": "https://tnsta.gov.in/pdfpage/pdfpage_tn_2YxdyJF_2023_03_09.pdf",
    "Haryana": "https://hartrans.gov.in/acts-rules/",
    "Himachal Pradesh": "https://himachal.gov.in/transport/Content/MenuContent?qs=%2BWcLOPiE4QDrMOJ2Kk1v%2Fg%3D%3D",
    "Rajasthan": "https://transport.rajasthan.gov.in/content/transportportal/en/transport/RajasthanActAndrules.html",
}
DIRECTORY = "https://www.india.gov.in/directory/web-directory/state-uts"
auth_lock = Lock()
publish_lock = Lock()
draft_lock = Lock()
sessions = {}
drafts = {}
failed = []


def settings_for(request):
    try:
        settings = json.loads(SETTINGS.read_text(encoding="utf-8"))
    except (FileNotFoundError, ValueError):
        raise HTTPException(404) from None
    supplied = request.headers.get("x-nyaya-admin-key", "")
    if not hmac.compare_digest(settings["key"].encode(), supplied.encode()):
        raise HTTPException(404)
    return settings


def token_for(request):
    return request.headers.get("authorization", "").removeprefix("Bearer ")


def require_session(request, settings):
    token = token_for(request)
    with auth_lock:
        session = sessions.get(token)
        if not session or session[0] <= time.monotonic() or session[1] != settings["key"]:
            raise HTTPException(401, "Sign in to continue.")
    return token


@router.get("/gate")
def gate(request: Request):
    settings = settings_for(request)
    try:
        require_session(request, settings)
        return {"authenticated": True}
    except HTTPException:
        return {"authenticated": False}


async def bounded(request, limit):
    data = bytearray()
    async for chunk in request.stream():
        if len(data) + len(chunk) > limit:
            raise HTTPException(413, "Upload is too large.")
        data.extend(chunk)
    return bytes(data)


async def read_object(request):
    try:
        value = json.loads(await bounded(request, 2 * 1024**2))
        if isinstance(value, dict):
            return value
    except (ValueError, UnicodeError):
        pass
    raise HTTPException(400, "Invalid request body.")


def authenticate(settings, payload):
    username = payload.get("username")
    password = payload.get("password")
    if not isinstance(username, str) or not isinstance(password, str) or len(password) > 256 or len(username) > 80:
        raise HTTPException(401, "Invalid username or password.")
    with auth_lock:
        now = time.monotonic()
        failed[:] = [entry for entry in failed if now - entry < 300]
        if len(failed) >= 5:
            raise HTTPException(429, "Too many attempts. Try again in five minutes.")
        valid_password = hmac.compare_digest(settings["hash"], password_hash(password, settings["salt"]))
        if not valid_password or not hmac.compare_digest(settings["username"].encode(), username.encode()):
            failed.append(now)
            raise HTTPException(401, "Invalid username or password.")
        failed.clear()
        for token, entry in tuple(sessions.items()):
            if entry[0] <= now or entry[1] != settings["key"]:
                sessions.pop(token)
        token = secrets.token_urlsafe(32)
        sessions[token] = (now + SESSION_AGE, settings["key"])
        return {"token": token, "maxAge": SESSION_AGE}


@router.post("/login")
async def login(request: Request):
    settings = settings_for(request)
    payload = await read_object(request)
    return await run_in_threadpool(authenticate, settings, payload)


@router.post("/logout")
def logout(request: Request):
    settings = settings_for(request)
    token = require_session(request, settings)
    with auth_lock:
        sessions.pop(token, None)
    with draft_lock:
        for key, entry in tuple(drafts.items()):
            if entry[1] == token:
                drafts.pop(key)
    return {"ok": True}


@router.get("/library")
def library(request: Request):
    require_session(request, settings_for(request))
    rows = []
    for row in request.app.state.traffic_rules.passages.values():
        jurisdiction, instrument, kind, number = identity(row)
        rows.append({
            **{key: row[key] for key in ("id", "title", "citation", "url", "effective_from", "effective_to", "en")},
            "jurisdiction": jurisdiction, "instrument": instrument, "kind": kind, "number": number,
            "snapshot_only": bool(row.get("snapshot_only")),
            "excerpt": row["en"] if row.get("edition_summary") else row["excerpt"],
        })
    counts = {name: 0 for name in JURISDICTIONS}
    for row in rows:
        counts[row["jurisdiction"]] += 1
    return {"rows": rows, "coverage": [{"name": name, "count": count, "url": SOURCES.get(name, DIRECTORY)}
                                       for name, count in counts.items()]}


def prepare_pdf(raw, first, last, kind):
    if kind not in {"section", "rule", "regulation"} or not 1 <= first <= last <= first + 99:
        raise ValueError("Choose a valid range of up to 100 PDF pages.")
    if not raw.startswith(b"%PDF-"):
        raise ValueError("Select a text-based PDF.")
    with TemporaryDirectory(dir=SETTINGS.parent) as directory:
        pdf = Path(directory) / "upload.pdf"
        pdf.write_bytes(raw)
        sections = extract(pdf, first, last, kind)
    if len(sections) > 300 or sum(len(row["text"]) for row in sections.values()) > 800_000:
        raise ValueError("Too much text in the selected pages. Split the extraction into smaller batches.")
    for row in sections.values():
        row["chunks"] = chunk_text(row.pop("text"))
    return {"sha256": hashlib.sha256(raw).hexdigest(), "sections": sections}


@router.post("/extract")
async def extract_pdf(request: Request, first: int = 1, last: int = 1, kind: str = "section"):
    token = require_session(request, settings_for(request))
    raw = await bounded(request, LIMIT)
    try:
        draft = await run_in_threadpool(prepare_pdf, raw, first, last, kind)
    except ValueError as error:
        raise HTTPException(400, str(error)) from None
    except Exception:
        raise HTTPException(422, "Could not read this PDF. Use an unencrypted PDF with selectable text.") from None
    key = secrets.token_urlsafe(24)
    with draft_lock:
        now = time.monotonic()
        for old, entry in tuple(drafts.items()):
            if entry[0] <= now:
                drafts.pop(old)
        if len(drafts) >= 12:
            raise HTTPException(429, "Too many open drafts. Publish one or try again later.")
        drafts[key] = (now + DRAFT_AGE, token, draft)
    return {"draftId": key, "provisions": [
        {"key": number, "title": row["title"], "page": row["page"],
         "text": " ".join(part["text"] for part in row["chunks"])[:3000]}
        for number, row in draft["sections"].items()
    ]}


def publish_and_reload(request, token, payload):
    draft_id = payload.pop("draftId", None)
    if not isinstance(draft_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]{32}", draft_id):
        raise HTTPException(400, "Invalid draft.")
    with publish_lock:
        with draft_lock:
            entry = drafts.get(draft_id)
            if not entry or entry[0] <= time.monotonic() or entry[1] != token:
                raise HTTPException(404, "The draft expired. Extract the PDF again.")
        draft = entry[2]
        payload["sha256"] = draft["sha256"]
        try:
            path, count, skipped = publish(draft, payload, CORPUS)
        except (ValueError, TypeError, KeyError, AttributeError) as error:
            message = str(error) if isinstance(error, ValueError) else "Invalid provision review."
            raise HTTPException(400, message) from None
        if path:
            try:
                request.app.state.traffic_rules = TrafficRules()
            except Exception:
                path.unlink()
                raise HTTPException(500, "The index update failed. The previous corpus is still live.") from None
        with draft_lock:
            drafts.pop(draft_id, None)
        return {"published": count, "skipped": skipped}


@router.post("/publish")
async def publish_pdf(request: Request):
    token = require_session(request, settings_for(request))
    payload = await read_object(request)
    return await run_in_threadpool(publish_and_reload, request, token, payload)
