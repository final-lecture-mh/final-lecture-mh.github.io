from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont


root = Path(__file__).resolve().parents[1]
assets = root / "assets"
pages = sorted(root.glob("*.html"))
sources = pages + [root / "posters.json", root / "posters.js"]
characters = set(range(0x20, 0x7F))
for source in sources:
    characters.update(map(ord, source.read_text(encoding="utf-8")))

with TTFont(assets / "noto-serif-jp-common.woff2", recalcTimestamp=False) as font:
    options = subset.Options()
    options.name_IDs = ["*"]
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=characters)
    subsetter.subset(font)
    font.save(assets / "noto-serif-jp.woff2")
