from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parent.parent
source = root / "extension"
version = json.loads((source / "manifest.json").read_text(encoding="utf-8"))["version"]
output = root / "dist"
output.mkdir(exist_ok=True)
archive = output / f"TaipJe-{version}-UAT.zip"
files = sorted(path for path in source.rglob("*") if path.is_file())
with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as package:
    for path in files:
        package.write(path, path.relative_to(source).as_posix())
with zipfile.ZipFile(archive) as package:
    assert package.testzip() is None
    for path in files:
        assert package.read(path.relative_to(source).as_posix()) == path.read_bytes()
metadata = {"version": version, "files": len(files), "sha256": hashlib.sha256(archive.read_bytes()).hexdigest(), "zipBytes": archive.stat().st_size}
(output / "package.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")
print(json.dumps(metadata))
