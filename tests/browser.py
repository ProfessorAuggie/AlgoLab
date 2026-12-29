"""Serve a clean course at a temporary local address for Playwright checks."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def run(*checks, prefix=""):
    chromium = which("chromium") or which("chromium-browser") or which("google-chrome")
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser = pw.chromium.launch(executable_path=chromium)
                try:
                    for check in checks:
                        check(browser, f"http://127.0.0.1:{server.server_port}/{prefix}")
                finally:
                    browser.close()
        finally:
            server.shutdown()
