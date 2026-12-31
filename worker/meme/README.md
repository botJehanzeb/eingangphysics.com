# Meme of the day Worker

Serves the daily meme from a **private** R2 bucket. Future dates never leave the Worker.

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

`GET /today` streams today’s image. `GET /share/YYYY-MM-DD` and `GET /img/YYYY-MM-DD` return 404 for any Berlin date after today. There is no list endpoint.

## Deploy (manual)

Do not deploy from this draft. When you are ready:

1. Cloudflare account with Workers and R2.
2. Create a **private** R2 bucket named `eingang-memes` (no public access, no `r2.dev` URL).
3. `npx wrangler login` in `worker/meme`.
4. `npx wrangler deploy`.
5. Optional custom domain: `meme.eingangphysics.com` on the Worker route.
6. Point `MEME_WORKER_URL` in `assets/meme.js` at the live Worker URL.

Secrets: none required for read-only serving. Uploads use Wrangler auth (`CLOUDFLARE_API_TOKEN` with R2 edit) or R2 S3 keys if you extend the upload script.

The GitHub Pages repo must never contain real meme files or `schedule.json`.
