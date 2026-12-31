#!/usr/bin/env python3
"""Generate labelled TEST placeholder memes for local development."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "fixtures"
FONT = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf"
LABELS = [
    ("test-yesterday.png", "#e8f1fb", "TEST 1\nYesterday"),
    ("test-today.png", "#f5f5f7", "TEST 2\nToday"),
    ("test-tomorrow.png", "#fff4e5", "TEST 3\nTomorrow"),
    ("test-spare.png", "#eef8ef", "TEST 4\nSpare"),
]


def font(size):
    try:
        return ImageFont.truetype(FONT, size)
    except OSError:
        return ImageFont.load_default()


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, colour, label in LABELS:
        image = Image.new("RGB", (900, 900), colour)
        draw = ImageDraw.Draw(image)
        draw.rectangle((36, 36, 864, 864), outline="#1d1d1f", width=8)
        draw.multiline_text(
            (450, 450),
            label,
            fill="#1d1d1f",
            font=font(72),
            anchor="mm",
            align="center",
            spacing=16,
        )
        image.save(OUT / name, "PNG")
        print(OUT / name)


if __name__ == "__main__":
    main()
