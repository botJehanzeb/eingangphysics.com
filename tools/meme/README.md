# Meme tools

These scripts prepare images for the private R2 bucket used by `worker/meme`. Real memes stay out of the static site.

## TODO: after the Worker is live

`/meme/` is currently `noindex` and omitted from `sitemap.xml` because the Worker is not deployed yet. When the Worker is live, remove the noindex tag from `meme/index.html` and add `https://eingangphysics.com/meme/` back to `sitemap.xml`.

## Upload

```bash
python3 -m pip install pillow
cd worker/meme && npm install
node tools/meme/upload.mjs /path/to/images
```

The script converts each image to WebP, stores it under `memes/<uuid>.webp`, and appends the key to `schedule.json` on the next free Europe/Berlin date (one meme per day).

Local Miniflare bucket:

```bash
node tools/meme/upload.mjs tools/meme/fixtures --local --start yesterday
```

Auth:

- Wrangler login, or `CLOUDFLARE_API_TOKEN` with Account → R2 edit
- Optional `MEME_R2_BUCKET` (default `eingang-memes`)

`--local` writes to `worker/meme/.wrangler/state` for `wrangler dev`.

## Social exports

```bash
python3 -m pip install pillow qrcode
python3 tools/meme/export_social.py path/to/meme.webp --out tools/meme/out
```

Writes `instagram-1080x1350.png` and `tiktok-1080x1920.png`: meme centred, brand bar `Meme of the day · eingangphysics.com`, QR to `https://eingangphysics.com/meme/`. Colours and type follow `assets/site.css` (`--bg`, `--ink`, `--muted`, `--bluefill`, system/Inter).

## Fixtures

`tools/meme/fixtures/` holds generated images labelled TEST for local development only. Do not upload real memes into the Git repo.
