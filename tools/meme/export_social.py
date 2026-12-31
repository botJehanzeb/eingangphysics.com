#!/usr/bin/env python3
"""Stamp a meme for Instagram (1080x1350) and TikTok (1080x1920)."""
from __future__ import annotations

import argparse
from pathlib import Path

import qrcode
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
QR_URL = "https://eingangphysics.com/meme/"
BAR_TEXT = "Meme of the day · eingangphysics.com"

# Palette from assets/site.css
BG = "#f5f5f7"
SURFACE = "#ffffff"
INK = "#1d1d1f"
MUTED = "#6e6e73"
LINE = "#e0e0e0"
BLUEFILL = "#0071e3"

FONT_REG = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/macos/Inter-Bold.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def qr_image(size: int) -> Image.Image:
    qr = qrcode.QRCode(border=1, box_size=8)
    qr.add_data(QR_URL)
    qr.make(fit=True)
    image = qr.make_image(fill_color=INK, back_color=SURFACE).convert("RGB")
    return image.resize((size, size), Image.Resampling.NEAREST)


def fit_meme(src: Image.Image, box: tuple[int, int]) -> Image.Image:
    meme = src.convert("RGB")
    meme.thumbnail(box, Image.Resampling.LANCZOS)
    return meme


def stamp(src: Image.Image, width: int, height: int) -> Image.Image:
    canvas = Image.new("RGB", (width, height), BG)
    draw = ImageDraw.Draw(canvas)
    bar_h = 168 if height > 1500 else 148
    margin = 48
    qr_size = 112
    meme_box = (width - margin * 2, height - bar_h - margin * 2)
    meme = fit_meme(src, meme_box)
    x = (width - meme.width) // 2
    y = margin + (meme_box[1] - meme.height) // 2
    canvas.paste(meme, (x, y))

    bar_top = height - bar_h
    draw.rectangle((0, bar_top, width, height), fill=SURFACE)
    draw.line((0, bar_top, width, bar_top), fill=LINE, width=2)
    draw.rectangle((0, bar_top, 12, height), fill=BLUEFILL)

    qr = qr_image(qr_size)
    qr_x = width - margin - qr_size
    qr_y = bar_top + (bar_h - qr_size) // 2
    canvas.paste(qr, (qr_x, qr_y))

    title_font = font(FONT_BOLD, 32)
    text_x = margin + 16
    max_text_w = qr_x - text_x - 24
    if draw.textlength(BAR_TEXT, font=title_font) <= max_text_w:
        draw.text((text_x, bar_top + (bar_h - 32) // 2), BAR_TEXT, font=title_font, fill=INK)
    else:
        draw.text((text_x, bar_top + 42), "Meme of the day", font=title_font, fill=INK)
        draw.text((text_x, bar_top + 90), "eingangphysics.com", font=font(FONT_REG, 26), fill=MUTED)
    return canvas


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("image", type=Path)
    parser.add_argument("--out", type=Path, default=ROOT / "tools/meme/out")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    src = Image.open(args.image)
    instagram = stamp(src, 1080, 1350)
    tiktok = stamp(src, 1080, 1920)
    instagram_path = args.out / "instagram-1080x1350.png"
    tiktok_path = args.out / "tiktok-1080x1920.png"
    instagram.save(instagram_path, "PNG")
    tiktok.save(tiktok_path, "PNG")
    print(instagram_path)
    print(tiktok_path)


if __name__ == "__main__":
    main()
