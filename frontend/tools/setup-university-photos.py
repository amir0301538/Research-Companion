"""One-time local photo setup. Standard-library only; no database access."""
import hashlib, json, re, html, sys, urllib.request, urllib.parse
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "public" / "uploads" / "universities"
DEST.mkdir(parents=True, exist_ok=True)
SOURCES = json.loads((ROOT / "tools" / "campus-photo-sources.json").read_text(encoding="utf-8"))
HEADERS = {"User-Agent": "ResearchCompanionFYP/1.0 (manual local campus-photo setup)"}

def get(url, limit=25*1024*1024):
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=25) as response:
        data = response.read(limit+1)
    if len(data)>limit: raise ValueError("File exceeds size limit")
    return data

def image_type(b):
    if b.startswith(b"\xff\xd8\xff") and b.endswith(b"\xff\xd9"): return "jpg"
    if b.startswith(b"\x89PNG\r\n\x1a\n"): return "png"
    if b[:4]==b"RIFF" and b[8:12]==b"WEBP": return "webp"
    raise ValueError("Response was not a supported image")

def plain(x): return html.unescape(re.sub(r"<[^>]*>", "", x or "")).strip()

def metadata(item):
    params=urllib.parse.urlencode({"action":"query","titles":"File:"+item["file"],"prop":"imageinfo","iiprop":"url|size|sha1|extmetadata","format":"json"})
    result=json.loads(get("https://commons.wikimedia.org/w/api.php?"+params))
    info=next(iter(result["query"]["pages"].values()))["imageinfo"][0]
    ext=info.get("extmetadata",{})
    vals={k:plain(ext.get(k,{}).get("value","")) for k in ("Artist","LicenseShortName","LicenseUrl")}
    if not vals["Artist"] or not vals["LicenseShortName"]: raise ValueError("Photo credit or license not available")
    return info, vals

credits=DEST/"PHOTO-CREDITS.txt"
failed=[]
for item in SOURCES:
    slug=item["slug"]
    if any((DEST/f"{slug}.{ext}").is_file() for ext in ("jpg","jpeg","png","webp")):
        print(f"KEEP {slug}: existing photo",flush=True); continue
    try:
        info, vals=metadata(item)
        data=get(info["url"])
        if len(data)!=info["size"] or hashlib.sha1(data).hexdigest()!=info["sha1"]: raise ValueError("Original file checksum mismatch")
        ext=image_type(data)
        out=DEST/f"{slug}.{ext}"
        line=f"\n{out.name}: {item['file']} | {vals['Artist']} | {vals['LicenseShortName']} | {vals['LicenseUrl']} | {item['source']} | original, unchanged\n"
        with credits.open("a",encoding="utf-8") as f: f.write(line)
        temp=out.with_suffix(out.suffix+".part"); temp.write_bytes(data); temp.replace(out)
        print(f"SAVED {out.name} ({info['width']} x {info['height']})",flush=True)
        if info['width']<1920: print("  Review: original is below preferred 1920px width.",flush=True)
    except Exception as e:
        failed.append(slug); print(f"NOT SAVED {slug}: {e}",flush=True)
print("\nPhoto folder:",DEST)
print("Review campus identity, resolution and credits before publishing. Other campuses require manually selected photos.")
if failed: print("Retry or manually add:",", ".join(failed))
sys.exit(1 if failed else 0)
