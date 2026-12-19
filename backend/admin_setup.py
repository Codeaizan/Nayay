"""Create or rotate credentials for NyayaGuide's local admin dashboard."""

import argparse
import hashlib
import secrets

from .ingest import write_json
from .rag import ROOT


SETTINGS = ROOT / ".rag-runtime" / "admin-auth.json"


def password_hash(password, salt):
    return hashlib.scrypt(password.encode("utf-8"), salt=bytes.fromhex(salt), n=2**15, r=8, p=1, maxmem=64*1024**2).hex()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rotate", action="store_true")
    args = parser.parse_args()
    if SETTINGS.exists() and not args.rotate:
        parser.error("Already configured. Use --rotate to generate a new URL and password.")
    SETTINGS.parent.mkdir(exist_ok=True)
    password = secrets.token_urlsafe(27)
    salt = secrets.token_hex(16)
    key = secrets.token_urlsafe(24)
    write_json(SETTINGS, {"key": key, "username": "admin", "salt": salt, "hash": password_hash(password, salt)})
    handoff = SETTINGS.with_name("admin-access.txt")
    handoff.write_text(f"URL: http://127.0.0.1:3000/admin/{key}\nUsername: admin\nPassword: {password}\n", encoding="utf-8")
    print(f"Admin credentials saved to {handoff}. Keep it private and remove the plaintext copy after saving the credentials.")


if __name__ == "__main__":
    main()
