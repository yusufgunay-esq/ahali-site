"""Copy the posed key art rendered in the game repo (araclar/blender/site_poz.py -> work/site_poz/*.png)
into assets/img as trimmed WebP, and print each size for the template.
    python araclar/gorsel-al.py [D:/Projelerim/Ahali/work/site_poz]"""
import json, os, sys
from PIL import Image
KAYNAK = sys.argv[1] if len(sys.argv) > 1 else r"D:/Projelerim/Ahali/work/site_poz"
HEDEF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")
ISLER = {"aile": ("aile", 1600, True), "sohbet": ("sohbet", 1100, True), "kusak": ("kusak", 1000, True),
         "yuz_defne": ("yuz-defne", 600, False), "yuz_tarik": ("yuz-tarik", 600, False),
         "yuz_ece": ("yuz-ece", 600, False), "yuz_kemal": ("yuz-kemal", 600, False), "gitar": ("gitar", 900, True)}
olcu_yolu = os.path.join(HEDEF, "olcu.json")
olcu = json.load(open(olcu_yolu)) if os.path.exists(olcu_yolu) else {}
for ad, (cik, gen, kirp) in ISLER.items():
    yol = os.path.join(KAYNAK, ad + ".png")
    if not os.path.exists(yol):
        print("YOK", yol); continue
    im = Image.open(yol).convert("RGBA")
    if kirp:
        x0, y0, x1, y1 = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
        p = int(0.04 * (x1 - x0))
        im = im.crop((max(0, x0 - p), max(0, y0 - p), min(im.width, x1 + p), y1))
    if im.width > gen:
        im = im.resize((gen, round(im.height * gen / im.width)), Image.LANCZOS)
    im.save(os.path.join(HEDEF, cik + ".webp"), "WEBP", quality=88, method=6)
    olcu[cik] = [im.width, im.height]
    print(cik, im.width, im.height, os.path.getsize(os.path.join(HEDEF, cik + ".webp")) // 1024, "KB")
json.dump(olcu, open(olcu_yolu, "w"), indent=1)
