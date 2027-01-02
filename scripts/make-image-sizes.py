"""Makes the w640/ and w1080/ copies used by src/lib/image-loader.ts (needs: pip install pillow).

All photos:   python scripts/make-image-sizes.py
Only some:    python scripts/make-image-sizes.py work-liberty.webp work-chief.webp
"""
import glob
import os
import sys
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

WIDTHS = (640, 1080)
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "media", "photos"))
for w in WIDTHS:
    os.makedirs(f"w{w}", exist_ok=True)


def make(name):
    im = Image.open(name).convert("RGB")
    for w in WIDTHS:
        small = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        small.save(f"w{w}/{name}", "WEBP", quality=80, method=5)


names = sys.argv[1:] or glob.glob("*.webp")
with ThreadPoolExecutor(6) as ex:
    list(ex.map(make, names))
print(f"{len(names)} photos done")
