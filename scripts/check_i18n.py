#!/usr/bin/env python3
"""Check locale structure, source versions and translation fingerprints (no dependencies)."""
import hashlib, json, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parents[1]
def parse(path):
    raw = path.read_text(encoding="utf-8")
    if not raw.startswith("---\n"):
        return {}, raw
    _, head, body = raw.split("---\n", 2)
    data = {}
    for line in head.splitlines():
        if ": " not in line or line.startswith("#"):
            continue
        key, value = line.split(": ", 1)
        try:
            data[key] = json.loads(value)
        except json.JSONDecodeError:
            data[key] = value.strip("'\"")
    return data, body
def digest(body):
    return hashlib.sha256(body.encode("utf-8")).hexdigest()
def route(key, lang):
    path = "/" if key == "README.md" else "/" + (key[:-9] if key.endswith("/README.md") else key[:-3] + ".html")
    return path if lang == "en" else "/" + lang + path
errors, warnings, seen = [], [], set()
source, translated = {}, {}
for path in root.rglob("*.md"):
    if any(part.startswith(".") or part == "_site" for part in path.relative_to(root).parts):
        continue
    meta, body = parse(path)
    if not meta.get("translation_key"):
        continue
    key, lang = meta["translation_key"], meta.get("lang")
    pair = (key, lang)
    if pair in seen:
        errors.append(f"{path}: duplicate page key and language {pair}")
    seen.add(pair)
    if meta.get("permalink") != route(key, lang):
        errors.append(f"{path}: unexpected permalink")
    if lang == "en":
        source[key] = (meta, body)
    else:
        translated[pair] = (meta, body, path)
        expected = root / "i18n" / lang / key
        if path != expected:
            errors.append(f"{path}: expected {expected}")
        if meta.get("translation_status") not in {"pending", "published", "outdated"}:
            errors.append(f"{path}: invalid status")
        if not meta.get("translation_version") or not meta.get("source_sha256"):
            errors.append(f"{path}: missing revision or source fingerprint")
        if meta.get("translation_status") == "published" and "Replace this placeholder" in body:
            errors.append(f"{path}: placeholder marked published")
for (key, lang), (meta, body, path) in translated.items():
    if key not in source:
        errors.append(f"{path}: no source page")
        continue
    srcmeta, srcbody = source[key]
    if meta.get("translation_status") == "published":
        if meta.get("source_sha256") != digest(srcbody) or meta.get("content_version") != srcmeta.get("content_version"):
            warnings.append(f"{path.relative_to(root)}: published translation needs review against current source")
for lang in {lang for _, lang in translated}:
    for key in source:
        if (key, lang) not in translated:
            warnings.append(f"{lang}: {key} has no translation yet")
for line in errors:
    print("ERROR:", line)
for line in warnings:
    print("WARNING:", line)
print(f"{len(source)} source pages; {len(translated)} localized pages; {len(errors)} errors; {len(warnings)} review warnings.")
sys.exit(bool(errors))
