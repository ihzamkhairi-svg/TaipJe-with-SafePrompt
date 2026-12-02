from pathlib import Path
import argparse
import json
import re
import datetime

# Raises the extension version in every location it is displayed or enforced,
# so a build can always be identified from any page. Usage:
#   python tools/bump-version.py            -> patch +1 (0.2.0 -> 0.2.1)
#   python tools/bump-version.py --minor    -> minor +1, patch reset (0.2.9 -> 0.3.0)
#   python tools/bump-version.py --set 0.3.0
root = Path(__file__).resolve().parent.parent
ext = root / "extension"

def current():
    return json.loads((ext / "manifest.json").read_text(encoding="utf-8"))["version"]

def bump(version, kind):
    major, minor, patch = (int(x) for x in version.split("."))
    if kind == "minor":
        return f"{major}.{minor + 1}.0"
    if kind == "major":
        return f"{major + 1}.0.0"
    return f"{major}.{minor}.{patch + 1}"

def write_all(old, new, today=None):
    today = today or datetime.date.today().isoformat()
    replacements = [
        ("extension/manifest.json", 1, f'"{old}"', f'"{new}"'),
        ("extension/content.js", None, f"Versi {old}", f"Versi {new}"),
        ("extension/manager.html", None, f"Versi {old}", f"Versi {new}"),
        ("extension/popup.html", None, f"Versi {old}", f"Versi {new}"),
        ("extension/INSTALL.md", 1, old, new),
    ]
    for rel, count, old_text, new_text in replacements:
        path = root / rel
        text = path.read_text(encoding="utf-8")
        occurrences = text.count(old_text)
        if count and occurrences != count:
            raise SystemExit(f"{rel}: expected {count} occurrence(s) of '{old_text}', found {occurrences}")
        if not count and occurrences < 1:
            raise SystemExit(f"{rel}: no occurrence of '{old_text}'")
        path.write_text(text.replace(old_text, new_text), encoding="utf-8", newline="")
        print(f"{rel}: {old} -> {new}")
    # privacy.html carries version + last-updated date on one line.
    privacy = root / "extension/privacy.html"
    text = privacy.read_text(encoding="utf-8")
    pattern = r"Dikemas kini: [^<·]+· Versi " + re.escape(old)
    if not re.search(pattern, text):
        raise SystemExit("privacy.html: version line not found")
    text = re.sub(pattern, f"Dikemas kini: {today} · Versi {new}", text)
    privacy.write_text(text, encoding="utf-8", newline="")
    print(f"extension/privacy.html: -> Versi {new} ({today})")

parser = argparse.ArgumentParser(description="Bump TaipJe extension version everywhere.")
parser.add_argument("--minor", action="store_true", help="bump minor version (x.Y.0)")
parser.add_argument("--major", action="store_true", help="bump major version (X.0.0)")
parser.add_argument("--set", dest="explicit", metavar="X.Y.Z", help="set an explicit version")
args = parser.parse_args()

old = current()
if args.explicit:
    if not re.fullmatch(r"\d+\.\d+\.\d+", args.explicit):
        raise SystemExit("Version must be MAJOR.MINOR.PATCH")
    new = args.explicit
elif args.major:
    new = bump(old, "major")
elif args.minor:
    new = bump(old, "minor")
else:
    new = bump(old, "patch")
write_all(old, new)
print(f"Version raised: {old} -> {new}")
