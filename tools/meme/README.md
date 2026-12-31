# Meme tools

These scripts prepare images for the private R2 bucket used by `worker/meme`. Real memes stay out of the static site.

## Live status

The Worker is live at `https://meme.eingangphysics.workers.dev`. `/meme/` is indexable and listed in `sitemap.xml`. The current schedule runs through **2027-01-12**.

## Deploy

```bash
cd worker/meme
npx wrangler login
npx wrangler deploy
```

`wrangler.toml` uses Worker name `meme`, so this updates the live Worker.

## Upload

```bash
python3 -m pip install pillow
cd worker/meme && npm install
node tools/meme/upload.mjs /path/to/images
```

The script converts each image to WebP, stores it under `memes/<uuid>.webp`, and appends the key to `schedule.json` on the next free Europe/Berlin date (one meme per day). New batches continue after the last scheduled date.

For a remote upload, omit `--local` and authenticate with Wrangler login or `CLOUDFLARE_API_TOKEN` (Account → R2 edit). Optional `MEME_R2_BUCKET` defaults to `eingang-memes`.

Local Miniflare bucket:

```bash
node tools/meme/upload.mjs tools/meme/fixtures --local --start yesterday
```

`--local` writes to `worker/meme/.wrangler/state` for `wrangler dev`.

## Social exports

```bash
python3 -m pip install pillow qrcode
python3 tools/meme/export_social.py path/to/meme.webp --out tools/meme/out
```

Writes `instagram-1080x1350.png` and `tiktok-1080x1920.png`: meme centred, brand bar `Meme of the day · eingangphysics.com`, QR to `https://eingangphysics.com/meme/`. Colours and type follow `assets/site.css` (`--bg`, `--ink`, `--muted`, `--bluefill`, system/Inter).

## Fixtures

`tools/meme/fixtures/` holds generated images labelled TEST for local development only. Do not upload real memes into the Git repo.
