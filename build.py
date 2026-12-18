"""Build the standalone offline game from sources and local assets."""

import base64
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
ASSETS = ROOT / "assets"
FONTS = ASSETS / "fonts"
OUTPUT = ROOT / "outputs" / "Tham-tu-hoang-da.html"
STYLES = ["style.css", "story.css", "small.css", "novel.css"]
SCRIPTS = [
    "audio.js", "photos.js", "main.js", "story.js",
    "arc1.js", "arc2.js", "arc3.js", "novel.js",
    "stills.js", "drawings.js", "cases.js", "puzzles.js", "play.js",
]
MIME = {".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2"}


def read(path):
    return path.read_text(encoding="utf-8")


def asset_url(match):
    name = match.group(1)
    suffix = Path(name).suffix
    path = (FONTS if suffix == ".woff2" else ASSETS) / name
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return "data:" + MIME[suffix] + ";base64," + data


def build():
    html = read(SRC / "frame.html")
    blocks = {
        "@@fonts": read(FONTS / "embed.css"),
        "@@css": "\n".join(read(SRC / file) for file in STYLES),
        "@@tuning": read(SRC / "tuning.css"),
        "@@code": "\n".join(read(SRC / file) for file in SCRIPTS) + "\nmenu();",
        "@@licenses": "\n".join(
            file.stem + "\n" + read(file).replace("--", "- -")
            for file in sorted(FONTS.glob("*.txt"))
        ),
    }
    for tag, content in blocks.items():
        if html.count(tag) != 1:
            raise ValueError(f"Missing or duplicate marker in frame.html: {tag}")
        html = html.replace(tag, content)
    html = re.sub(r"@([\w.+-]+\.(?:png|webp|woff2))@", asset_url, html)
    if "@@" in html or "url(@" in html:
        raise ValueError("Unresolved placeholder in HTML or stylesheet")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(html.encode("utf-8"))
    print(f"Built {OUTPUT.name} ({OUTPUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    build()
