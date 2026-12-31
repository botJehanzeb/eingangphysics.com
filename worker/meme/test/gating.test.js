import assert from "node:assert/strict";
import test from "node:test";
import { handleRequest } from "../src/index.js";
import {
  berlinDate,
  isFutureDate,
  secondsUntilBerlinMidnight,
} from "../src/dates.js";

const TODAY_KEY = "memes/11111111-1111-4111-8111-111111111111.webp";
const YESTERDAY_KEY = "memes/22222222-2222-4222-8222-222222222222.webp";
const TOMORROW_KEY = "memes/33333333-3333-4333-8333-333333333333.webp";

function memoryBucket(entries) {
  return {
    async get(key) {
      if (!(key in entries)) return null;
      const value = entries[key];
      const bytes = typeof value === "string" ? new TextEncoder().encode(value) : value;
      return {
        body: bytes,
        httpMetadata: {
          contentType: key.endsWith(".json") ? "application/json" : "image/webp",
        },
        async text() {
          return typeof value === "string" ? value : new TextDecoder().decode(value);
        },
        async arrayBuffer() {
          return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
        },
      };
    },
  };
}

function envWithSchedule() {
  return {
    MEMES: memoryBucket({
      "schedule.json": JSON.stringify({
        "2026-12-30": YESTERDAY_KEY,
        "2026-12-31": TODAY_KEY,
        "2027-01-01": TOMORROW_KEY,
      }),
      [YESTERDAY_KEY]: "yesterday-bytes",
      [TODAY_KEY]: "today-bytes",
      [TOMORROW_KEY]: "tomorrow-bytes",
    }),
  };
}

async function get(path, now, origin = "https://eingangphysics.com") {
  const request = new Request(`https://meme.example${path}`, {
    headers: origin ? { Origin: origin } : {},
  });
  return handleRequest(request, envWithSchedule(), now);
}

test("Berlin date uses Europe/Berlin, including the midnight edge", () => {
  assert.equal(berlinDate(new Date("2026-12-31T22:59:59Z")), "2026-12-31");
  assert.equal(berlinDate(new Date("2026-12-31T23:00:00Z")), "2027-01-01");
  assert.equal(berlinDate(new Date("2026-03-29T00:30:00Z")), "2026-03-29");
  assert.equal(berlinDate(new Date("2026-03-29T22:00:00Z")), "2026-03-30");
});

test("secondsUntilBerlinMidnight lands on the next Berlin date", () => {
  const before = new Date("2026-12-31T22:59:50Z");
  const wait = secondsUntilBerlinMidnight(before);
  assert.ok(wait >= 9 && wait <= 12);
  assert.equal(berlinDate(new Date(before.getTime() + wait * 1000)), "2027-01-01");
});

test("future dates are gated against Berlin today", () => {
  const now = new Date("2026-12-31T22:59:59Z");
  assert.equal(isFutureDate("2026-12-31", now), false);
  assert.equal(isFutureDate("2027-01-01", now), true);
  assert.equal(isFutureDate("2027-01-01", new Date("2026-12-31T23:00:00Z")), false);
});

test("/today serves today's meme and never the future key", async () => {
  const res = await get("/today", new Date("2026-12-31T12:00:00Z"));
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "today-bytes");
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), "https://eingangphysics.com");
  assert.match(res.headers.get("Cache-Control"), /^public, max-age=\d+$/);
  assert.equal([...res.headers.values()].join(" ").includes(TOMORROW_KEY), false);
});

test("future /share and /img return 404 and do not leak keys", async () => {
  const now = new Date("2026-12-31T22:59:59Z");
  for (const path of ["/share/2027-01-01", "/img/2027-01-01"]) {
    const res = await get(path, now);
    const body = await res.text();
    assert.equal(res.status, 404);
    assert.equal(body.includes(TOMORROW_KEY), false);
    assert.equal(body.includes("tomorrow-bytes"), false);
    assert.equal([...res.headers.values()].join(" ").includes(TOMORROW_KEY), false);
  }
});

test("after Berlin midnight the previously future date becomes available", async () => {
  const now = new Date("2026-12-31T23:00:00Z");
  const img = await get("/img/2027-01-01", now);
  assert.equal(img.status, 200);
  assert.equal(await img.text(), "tomorrow-bytes");
  const share = await get("/share/2027-01-01", now);
  assert.equal(share.status, 200);
  const html = await share.text();
  assert.match(html, /\/img\/2027-01-01/);
  assert.equal(html.includes(TOMORROW_KEY), false);
});

test("past /img is allowed and CORS rejects unknown origins", async () => {
  const past = await get("/img/2026-12-30", new Date("2026-12-31T12:00:00Z"));
  assert.equal(past.status, 200);
  assert.equal(await past.text(), "yesterday-bytes");

  const blocked = await get("/today", new Date("2026-12-31T12:00:00Z"), "https://evil.example");
  assert.equal(blocked.headers.get("Access-Control-Allow-Origin"), null);

  const local = await get("/today", new Date("2026-12-31T12:00:00Z"), "http://127.0.0.1:8765");
  assert.equal(local.headers.get("Access-Control-Allow-Origin"), "http://127.0.0.1:8765");
});

test("/today.json reports size without leaking keys or future dates", async () => {
  const res = await get("/today.json", new Date("2026-12-31T12:00:00Z"));
  const body = await res.text();
  assert.equal(res.status, 200);
  assert.equal(body.includes(TODAY_KEY), false);
  assert.equal(body.includes(TOMORROW_KEY), false);
  assert.equal(body.includes("2027-01-01"), false);
  const data = JSON.parse(body);
  assert.equal(data.date, "2026-12-31");
});

test("unknown paths cannot list or fetch schedule objects", async () => {
  const now = new Date("2026-12-31T12:00:00Z");
  for (const path of ["/", "/schedule.json", "/memes", "/list", `/img/${TOMORROW_KEY}`]) {
    const res = await get(path, now);
    const body = await res.text();
    assert.equal(res.status, 404);
    assert.equal(body.includes(TOMORROW_KEY), false);
    assert.equal(body.includes(TODAY_KEY), false);
  }
});
