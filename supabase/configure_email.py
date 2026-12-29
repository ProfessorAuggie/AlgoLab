"""Set up shared DSAlgo Lab and CodeNerve email codes on the CodeNerve Supabase project."""
import argparse
import getpass
import json
import os
import sys
import urllib.error
import urllib.request
import warnings

URL = "https://api.supabase.com/v1/projects/qscgzxvlidgpgojhiqod/config/auth"
SUBJECT = "Your DSAlgo Lab and CodeNerve sign-in code"
TEMPLATE = """<div style="padding:24px;background:#eff6ff;font:16px/1.5 Arial,sans-serif;color:#102139">
  <div style="max-width:440px;margin:auto;background:white;border-top:5px solid #61AFEF;padding:24px">
    <strong>DSAlgo Lab &amp; CodeNerve</strong>
    <h1 style="font-size:24px">Your sign-in code</h1>
    <p>Enter this code on the page where you requested it.</p>
    <p style="background:#edf6ff;padding:16px;text-align:center;font:bold 26px monospace;letter-spacing:3px">{{ .Token }}</p>
    <p>Keep this code private. If you didn't request it, ignore this email.</p>
  </div>
</div>"""


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def request(token, changes=None):
    req = urllib.request.Request(
        URL, method="GET" if changes is None else "PATCH",
        data=None if changes is None else json.dumps(changes).encode(),
        headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"},
    )
    with urllib.request.build_opener(NoRedirect()).open(req, timeout=30) as response:
        if changes is None:
            config = json.load(response)
            if not isinstance(config, dict) or "external_email_enabled" not in config:
                raise SystemExit("Unexpected Auth settings. No further changes sent.")
            return config


def setting(name, private=False):
    value = os.getenv(name)
    if not value and sys.stdin.isatty():
        # Never fall back to echoing a credential when the terminal lacks hidden input.
        with warnings.catch_warnings():
            warnings.simplefilter("error", getpass.GetPassWarning)
            value = (getpass.getpass if private else input)(name + ": ")
    if not value or not value.strip() or "\r" in value or "\n" in value:
        raise SystemExit("Missing or invalid " + name + ". No changes sent.")
    return value


def smtp_settings():
    sender, host, port = setting("SMTP_FROM"), setting("SMTP_HOST"), setting("SMTP_PORT")
    if sender.count("@") != 1 or sender.startswith("@") or sender.endswith("@") or " " in sender:
        raise SystemExit("Use a verified SMTP sender address.")
    if not port.isdigit() or not 1 <= int(port) <= 65535:
        raise SystemExit("Invalid SMTP port.")
    return dict(smtp_admin_email=sender, smtp_host=host, smtp_port=port,
                smtp_sender_name="DSAlgo Lab & CodeNerve", smtp_user=setting("SMTP_USER"),
                smtp_pass=setting("SMTP_PASS", private=True))


class Arguments(argparse.ArgumentParser):
    def error(self, message):
        # Do not echo a token accidentally supplied as an argument.
        super().error("Only --check or --smtp is accepted. Never supply credentials as arguments.")


def main():
    parser = Arguments(description=__doc__, allow_abbrev=False)
    options = parser.add_mutually_exclusive_group()
    options.add_argument("--check", action="store_true", help="Inspect the settings without writing.")
    options.add_argument("--smtp", action="store_true", help="Also set or replace the verified SMTP sender.")
    args = parser.parse_args()
    token = setting("SUPABASE_ACCESS_TOKEN", private=True).strip()
    current = request(token)
    if current.get("disable_signup"):
        raise SystemExit("New accounts are disabled. Review the project-wide signup policy first.")

    expected = dict(external_email_enabled=True, mailer_autoconfirm=False)
    if "external_email_magic_link_disabled" in current:
        expected["external_email_magic_link_disabled"] = False
    for flow in ("confirmation", "magic_link"):
        expected[f"mailer_templates_{flow}_content"] = TEMPLATE
        expected[f"mailer_subjects_{flow}"] = SUBJECT
    if args.smtp:
        expected.update(smtp_settings())

    # Supabase redacts the SMTP password. Only submit it on explicit --smtp runs.
    changes = {k: v for k, v in expected.items() if k == "smtp_pass" or current.get(k) != v}
    if changes and not args.check:
        request(token, changes)
        current = request(token)
    missing = [k for k, v in expected.items() if k != "smtp_pass" and current.get(k) != v]
    if missing:
        raise SystemExit("Settings still pending: " + ", ".join(missing))
    print("Verified shared email sign-in and both code templates for DSAlgo Lab and CodeNerve.")
    print("Custom SMTP configured. Test delivery on both sites." if current.get("smtp_host")
          else "The built-in sender only delivers to project team addresses. Use --smtp for public delivery.")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.HTTPError as error:
        sys.exit(f"Supabase returned HTTP {error.code}. Check project access and Auth settings.")
    except (OSError, ValueError, EOFError, getpass.GetPassWarning):
        sys.exit("Could not verify settings. Check the connection and terminal, then retry with --check.")
