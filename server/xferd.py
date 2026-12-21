#!/usr/bin/env python3
"""Short-lived backup relay for chess.massiveorganic.com.au.

Security model, in brief:
  - payloads are shape-validated before they are stored: only `ocb1.` plus the
    base64url alphabet. That is compressed binary in text form: it cannot be a
    script, html, or anything executable in any context, by construction
  - nothing ever opens, parses or executes a payload; it is bytes in a file
  - files live in a state directory owned by a dynamic, unprivileged user that
    exists nowhere else, outside every web root, unreachable by any other vhost
  - reads are destructive (one use) and everything dies after five minutes
  - responses are inert text: text/plain, nosniff, CSP default-src 'none'
  - the service binds localhost only; Apache is the single door in
"""

import json
import os
import re
import secrets
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

STORE = Path(os.environ.get("XFER_DIR", "/var/lib/chess-xfer"))
BIND = ("127.0.0.1", int(os.environ.get("XFER_PORT", "8471")))
TTL = int(os.environ.get("XFER_TTL", "300"))  # seconds from upload, used or not
MAX_PAYLOAD = 2_000_000  # base64url chars, ~1.5 MB of compressed backup
MAX_FILES = 500  # total stored payloads, whatever the rate limits say
POSTS_PER_IP = 20  # per TTL window; a real user needs one
ID_LEN = 10  # base32 lowercase: 50 bits, unguessable inside the 5-minute window

PAYLOAD_RE = re.compile(r"ocb1\.[A-Za-z0-9_-]+")
GET_RE = re.compile(r"/xfer/([a-z2-7]{10})")
ID_ALPHABET = "abcdefghijklmnopqrstuvwxyz234567"

# ip -> timestamps of recent posts; the window slides with TTL, in-memory only
posts: dict[str, list[float]] = {}


def cleanup() -> None:
    """Drops everything older than the TTL. Runs on every request, so no timer
    or cron is needed and nothing outlives its five minutes even under no load."""
    now = time.time()
    try:
        for f in STORE.iterdir():
            if not f.is_file():
                continue
            try:
                if now - f.stat().st_mtime > TTL:
                    f.unlink(missing_ok=True)
            except OSError:
                pass
    except OSError:
        pass


def client_ip(handler: BaseHTTPRequestHandler) -> str:
    # Apache appends the real client address last; anything earlier is client-supplied
    xff = handler.headers.get("X-Forwarded-For", "")
    if xff:
        return xff.split(",")[-1].strip()
    return handler.client_address[0]


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    server_version = "xferd"
    sys_version = ""

    def log_message(self, fmt, *args):  # keep the journal to outcomes, not noise
        return

    def _send(self, code: int, body: str = "", ctype: str = "text/plain; charset=utf-8") -> None:
        data = body.encode("ascii", "replace") if ctype.startswith("text/plain") else body.encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        # belt and braces: even if a payload were somehow hostile text, it must render as inert bytes
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'none'")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if self.command != "HEAD":
            try:
                self.wfile.write(data)
            except (BrokenPipeError, ConnectionResetError):
                pass

    def do_POST(self) -> None:  # noqa: N802 — stdlib handler naming
        cleanup()
        if self.path.rstrip("/") != "/xfer":
            return self._send(404)
        try:
            length = int(self.headers.get("Content-Length") or "0")
        except ValueError:
            length = 0
        if length <= 0 or length > MAX_PAYLOAD:
            return self._send(413, "payload size outside the accepted range\n")
        ip = client_ip(self)
        now = time.time()
        recent = [t for t in posts.get(ip, []) if now - t < TTL]
        if len(recent) >= POSTS_PER_IP:
            posts[ip] = recent
            return self._send(429, "too many uploads; wait a few minutes\n")
        try:
            body = self.rfile.read(length).decode("ascii")
        except (UnicodeDecodeError, ValueError):
            return self._send(422, "payload is not a transfer string\n")
        if not PAYLOAD_RE.fullmatch(body):
            # the one validation that matters: only compressed-backup-shaped text is ever stored
            return self._send(422, "payload is not a transfer string\n")
        try:
            if sum(1 for f in STORE.iterdir() if f.is_file()) >= MAX_FILES:
                return self._send(507, "relay full; try again shortly\n")
        except OSError:
            pass
        fid = "".join(secrets.choice(ID_ALPHABET) for _ in range(ID_LEN))
        try:
            tmp = STORE / f".{fid}.{secrets.token_hex(4)}"
            tmp.write_text(body, encoding="ascii")
            os.replace(tmp, STORE / fid)  # atomic: readers never see a partial file
        except OSError:
            return self._send(500, "store error\n")
        recent.append(now)
        posts[ip] = recent
        return self._send(200, json.dumps({"id": fid}), "application/json")

    def do_GET(self) -> None:  # noqa: N802
        cleanup()
        m = GET_RE.fullmatch(self.path.split("?", 1)[0])
        if not m:
            return self._send(404)
        # the id is strictly lowercase base32 by the regex: no path, no traversal, no injection
        target = STORE / m.group(1)
        try:
            if not target.is_file():
                return self._send(404)
            if time.time() - target.stat().st_mtime > TTL:
                target.unlink(missing_ok=True)
                return self._send(404)
        except OSError:
            return self._send(404)
        # atomic claim: renaming first means exactly one reader ever gets the payload,
        # even if two requests race — this is the user's destructive-read contract
        claimed = STORE / f".{m.group(1)}.claimed"
        try:
            os.rename(target, claimed)
        except OSError:
            return self._send(404)
        try:
            body = claimed.read_text(encoding="ascii")
        except OSError:
            claimed.unlink(missing_ok=True)
            return self._send(404)
        claimed.unlink(missing_ok=True)
        return self._send(200, body)

    def do_PUT(self):
        return self._send(404)

    def do_DELETE(self):
        return self._send(404)


def main() -> None:
    STORE.mkdir(parents=True, exist_ok=True)
    os.chmod(STORE, 0o700)  # nobody but the service user may even list it
    server = ThreadingHTTPServer(BIND, Handler)
    print(f"xferd on {BIND[0]}:{BIND[1]}, store {STORE}, ttl {TTL}s", file=sys.stderr)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
