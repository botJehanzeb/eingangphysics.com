# Meme of the day Worker

Serves the daily meme from a **private** R2 bucket. Future dates never leave the Worker.

The live Worker is named `meme` and is published at `https://meme.eingangphysics.workers.dev`. A plain `wrangler deploy` from this directory updates that Worker.

## Local

```bash
cd worker/meme
npm install
npm test
npx wrangler dev --persist-to .wrangler/state
```

Seed labelled TEST placeholders (yesterday / today / tomorrow, Europe/Berlin):

```bash
python3 tools/meme/make_fixtures.py
node tools/meme/upload.mjs tools/meme/fixtures --local --start yesterday
```

`GET /today` streams today’s image. `GET /today.json` returns today’s date and image size. `GET /share/YYYY-MM-DD` and `GET /img/YYYY-MM-DD` return 404 for any Berlin date after today. There is no list endpoint.

## Deploy

1. Cloudflare account with Workers and R2.
2. Private R2 bucket `eingang-memes` (no public access, no `r2.dev` URL).
3. `npx wrangler login` in `worker/meme`.
4. `npx wrangler deploy`.
5. Optional custom domain: `meme.eingangphysics.com`.
6. `MEME_WORKER_URL` in `assets/meme.js` already points at `https://meme.eingangphysics.workers.dev`.

Secrets: none required for read-only serving. Uploads use Wrangler auth (`CLOUDFLARE_API_TOKEN` with R2 edit).

The GitHub Pages repo must never contain real meme files or `schedule.json`.
