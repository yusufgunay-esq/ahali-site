"""Copy the chosen in-game frames from the game repo into assets/img as WebP and record their
sizes for the template. The sources are the game's own evidence renders (the Unity build, not
Blender key art); point the first argument at another folder to swap in new captures.

    python araclar/kare-al.py D:/Projelerim/Ahali/_claude/gorsel-rapor
"""
import json, os, sys
from PIL import Image

KAYNAK = sys.argv[1] if len(sys.argv) > 1 else r"D:/Projelerim/Ahali/_claude/gorsel-rapor"
HEDEF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")
# site key -> (source file, output width)
ISLER = {
    "kare-bahce": ("vs-dikey-dilim-02.png", 1600),
    "kare-sofra": ("vs-dikey-dilim-06.png", 1400),
    "kare-kesit": ("vs-dikey-dilim-03.png", 1400),
}

olcu_yolu = os.path.join(HEDEF, "olcu.json")
olcu = json.load(open(olcu_yolu)) if os.path.exists(olcu_yolu) else {}
for ad, (kaynak, gen) in ISLER.items():
    yol = os.path.join(KAYNAK, kaynak)
    if not os.path.exists(yol):
        print("YOK", yol)
        continue
    im = Image.open(yol).convert("RGB")
    if im.width > gen:
        im = im.resize((gen, round(im.height * gen / im.width)), Image.LANCZOS)
    im.save(os.path.join(HEDEF, ad + ".webp"), "WEBP", quality=86, method=6)
    olcu[ad] = [im.width, im.height]
    print(ad, im.width, im.height, os.path.getsize(os.path.join(HEDEF, ad + ".webp")) // 1024, "KB")
json.dump(olcu, open(olcu_yolu, "w"), indent=1)
