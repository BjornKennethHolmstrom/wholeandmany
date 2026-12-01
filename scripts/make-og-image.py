"""Regenerates static/og-image.png (1200x630) from the Whole & Many logo geometry.

Not part of the build. Run manually if the logo or tagline changes:
    python3 scripts/make-og-image.py          (requires Pillow)
"""
from PIL import Image, ImageDraw, ImageFont

W, H, S = 1200, 630, 3  # output size and supersampling factor
PAPER = (250, 249, 245)
INK = (39, 51, 61)
MUTED = (83, 97, 108)
COL = {
    "blue": (72, 109, 145),
    "green": (71, 139, 131),
    "gold": (182, 154, 89),
    "violet": (132, 113, 156),
}
ORDER = ["blue", "green", "gold", "violet"] * 2

def logo(size):
    """Logo drawn on a transparent square of `size` px (200-unit viewBox)."""
    k = size / 200 * S
    img = Image.new("RGBA", (int(200 * k), int(200 * k)), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    c = 100 * k
    def ring(r, color, width, alpha):
        layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
        ImageDraw.Draw(layer).ellipse([c - r * k, c - r * k, c + r * k, c + r * k],
                                      outline=color + (alpha,), width=max(1, round(width * k)))
        return layer
    out = ring(87, COL["violet"], 1.3, 166)
    for i, name in enumerate(ORDER):
        layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
        ImageDraw.Draw(layer).ellipse([c - 31 * k, c - 73 * k, c + 31 * k, c + 73 * k],
                                      outline=COL[name] + (217,), width=max(1, round(1.45 * k)))
        out = Image.alpha_composite(out, layer.rotate(-22.5 * i, center=(c, c), resample=Image.BICUBIC))
    out = Image.alpha_composite(out, ring(20, COL["violet"], 1.3, 255))
    dot = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ImageDraw.Draw(dot).ellipse([c - 4 * k, c - 4 * k, c + 4 * k, c + 4 * k], fill=COL["violet"] + (255,))
    return Image.alpha_composite(out, dot)

canvas = Image.new("RGBA", (W, H), PAPER + (255,))
mark = logo(380)
mark = mark.resize((380, 380), Image.LANCZOS)
canvas.alpha_composite(mark, (90, (H - 380) // 2))

d = ImageDraw.Draw(canvas)
serif = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
title = ImageFont.truetype(serif, 76)
tag = ImageFont.truetype(serif, 34)
d.text((540, 215), "Whole & Many", font=title, fill=INK)
d.text((540, 345), "The art of seeing more fully.", font=tag, fill=MUTED)
d.line([(540, 322), (700, 322)], fill=COL["violet"], width=3)
canvas.convert("RGB").save("static/og-image.png", optimize=True)
print("ok")
