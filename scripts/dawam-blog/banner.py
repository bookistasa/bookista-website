"""Make a نشرة دوام blog cover: the post's photo + the Dawam logo, no text.

Usage: python3 scripts/dawam-blog/banner.py <photo> <story-id> [--focus-y 0.4]
Writes public/blog/<story-id>.webp and .jpg (1600x838). Needs Pillow only.
--focus-y: which part of a tall photo to keep, 0 = top, 1 = bottom (default 0.4).
"""
import argparse, os
from PIL import Image, ImageFilter, ImageDraw

W, H = 1600, 838
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

ap = argparse.ArgumentParser()
ap.add_argument("photo"); ap.add_argument("story_id")
ap.add_argument("--focus-y", type=float, default=0.4)
a = ap.parse_args()

ph = Image.open(a.photo).convert("RGB")
s = max(W / ph.width, H / ph.height)
ph = ph.resize((round(ph.width * s), round(ph.height * s)), Image.LANCZOS)
x = (ph.width - W) // 2
y = round((ph.height - H) * min(max(a.focus_y, 0), 1))
canvas = ph.crop((x, y, x + W, y + H)).convert("RGBA")

# soft dark fade at the top so the logo reads on any photo
fade = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(fade)
for i in range(260):
    d.line([(0, i), (W, i)], fill=(29, 29, 31, round(0.35 * 255 * (1 - i / 260))))
canvas = Image.alpha_composite(canvas, fade)

logo = Image.open(os.path.join(HERE, "dawam-logo-white.png")).convert("RGBA")
lh = 124
logo = logo.resize((round(logo.width * lh / logo.height), lh), Image.LANCZOS)
lx, ly = W - 72 - logo.width, 56
for blur, alpha, dy in ((4, 0.5, 2), (16, 0.55, 4), (40, 0.45, 8)):
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    mask = logo.split()[3].point(lambda v: round(v * alpha))
    sh.paste(Image.new("RGBA", logo.size, (0, 0, 0, 255)), (lx, ly + dy), mask)
    canvas = Image.alpha_composite(canvas, sh.filter(ImageFilter.GaussianBlur(blur)))
canvas.alpha_composite(logo, (lx, ly))

out = canvas.convert("RGB")
base = os.path.join(ROOT, "public", "blog", a.story_id)
out.save(base + ".jpg", quality=86)
out.save(base + ".webp", quality=84)
print("wrote", base + ".jpg", base + ".webp")
