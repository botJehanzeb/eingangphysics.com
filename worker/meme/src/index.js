import {
  berlinDate,
  isFutureDate,
  isIsoDate,
  mostRecentOnOrBefore,
  secondsUntilBerlinMidnight,
} from "./dates.js";
import { imageSize } from "./image-size.js";

const SITE = "https://eingangphysics.com/meme/";
const MEME_KEY_RE = /^memes\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.webp$/i;
const MOTIVATION_KEY_RE = /^motivation\/[0-9a-z._-]+\.webp$/i;

const MOTIVATION_LINES = [
  "Keep going. The next mark is still available.",
  "One careful step is enough for today.",
  "You do not need the whole paper at once.",
  "Rest is part of the working.",
  "Come back tomorrow. The meme will be here.",
];

export default {
  async fetch(request, env) {
    return handleRequest(request, env, new Date());
  },
};

export async function handleRequest(request, env, now = new Date()) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  const cors = corsHeaders(origin);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return withCors(new Response("Method not allowed", { status: 405 }), cors);
  }

  try {
    if (url.pathname === "/today") {
      return withCors(await serveToday(env, now, request.method), cors);
    }
    if (url.pathname === "/today.json") {
      return withCors(await serveTodayMeta(env, now, request.method), cors);
    }
    if (url.pathname === "/motivation") {
      return withCors(await serveMotivation(env, now, request.method), cors);
    }
    const share = url.pathname.match(/^\/share\/([^/]+)$/);
    if (share) {
      return withCors(await serveShare(env, now, share[1], url, request.method), cors);
    }
    const img = url.pathname.match(/^\/img\/([^/]+)$/);
    if (img) {
      return withCors(await serveDatedImage(env, now, img[1], request.method), cors);
    }
    return withCors(notFound(), cors);
  } catch {
    return withCors(new Response("Unavailable", { status: 503, headers: { "Cache-Control": "no-store" } }), cors);
  }
}

async function serveToday(env, now, method) {
  const today = berlinDate(now);
  const resolved = await resolveForToday(env, today);
  if (!resolved) return serveMotivation(env, now, method);
  return streamImage(env, resolved.key, method, cacheUntilMidnight(now), `meme-${resolved.date}`);
}

async function serveTodayMeta(env, now, method) {
  const today = berlinDate(now);
  const resolved = await resolveForToday(env, today);
  if (!resolved) return notFound();
  const obj = await env.MEMES.get(resolved.key);
  if (!obj) return notFound();
  const size = imageSize(await obj.arrayBuffer()) || {};
  const body = JSON.stringify({
    date: resolved.date,
    width: size.width || null,
    height: size.height || null,
  });
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cacheUntilMidnight(now),
  };
  if (method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(body, { status: 200, headers });
}

async function serveDatedImage(env, now, date, method) {
  if (!isIsoDate(date) || isFutureDate(date, now)) return notFound();
  const today = berlinDate(now);
  const schedule = await readSchedule(env);
  if (date === today) {
    const resolved = resolveTodayFromSchedule(schedule, today);
    if (!resolved) return notFound();
    return streamImage(env, resolved.key, method, cacheUntilMidnight(now), `meme-${resolved.date}`);
  }
  const key = schedule[date];
  if (!isMemeKey(key)) return notFound();
  return streamImage(env, key, method, "public, max-age=86400", `meme-${date}`);
}

async function serveShare(env, now, date, url, method) {
  if (!isIsoDate(date) || isFutureDate(date, now)) return notFound();
  const today = berlinDate(now);
  const schedule = await readSchedule(env);
  const key = date === today
    ? resolveTodayFromSchedule(schedule, today)?.key
    : schedule[date];
  if (!isMemeKey(key)) return notFound();

  const imageUrl = `${url.origin}/img/${date}`;
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>Meme of the day — Eingang Physics</title>
<meta name="description" content="Today’s physics meme from Eingang Physics.">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Eingang Physics">
<meta property="og:title" content="Meme of the day — Eingang Physics">
<meta property="og:description" content="A daily physics meme from Eingang Physics.">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${escapeHtml(imageUrl)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Meme of the day — Eingang Physics">
<meta name="twitter:image" content="${escapeHtml(imageUrl)}">
<meta http-equiv="refresh" content="0;url=${SITE}">
</head>
<body>
<p><a href="${SITE}">Meme of the day</a></p>
<script>location.replace(${JSON.stringify(SITE)});</script>
</body>
</html>`;
  const headers = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": date === today ? cacheUntilMidnight(now) : "public, max-age=3600",
  };
  if (method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(html, { status: 200, headers });
}

async function serveMotivation(env, now, method) {
  const today = berlinDate(now);
  const index = dayIndex(today);
  const text = MOTIVATION_LINES[index % MOTIVATION_LINES.length];
  const stored = await env.MEMES.get("motivation.json");
  if (stored) {
    try {
      const data = JSON.parse(await stored.text());
      const items = Array.isArray(data.items) ? data.items : [];
      const item = items[index % Math.max(items.length, 1)];
      if (item && isMotivationKey(item.key)) {
        return streamImage(env, item.key, method, cacheUntilMidnight(now), `motivation-${today}`);
      }
    } catch {
      // Fall through to the generated card.
    }
  }
  const svg = motivationSvg(text);
  const headers = {
    "Content-Type": "image/svg+xml; charset=utf-8",
    "Cache-Control": cacheUntilMidnight(now),
    ETag: `"motivation-${today}"`,
  };
  if (method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(svg, { status: 200, headers });
}

async function resolveForToday(env, today) {
  const schedule = await readSchedule(env);
  return resolveTodayFromSchedule(schedule, today);
}

function resolveTodayFromSchedule(schedule, today) {
  if (isMemeKey(schedule[today])) return { date: today, key: schedule[today] };
  const previous = mostRecentOnOrBefore(schedule, today);
  if (previous && isMemeKey(schedule[previous])) {
    return { date: previous, key: schedule[previous] };
  }
  return null;
}

async function readSchedule(env) {
  const obj = await env.MEMES.get("schedule.json");
  if (!obj) return {};
  try {
    const data = JSON.parse(await obj.text());
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

async function streamImage(env, key, method, cacheControl, etag) {
  if (!isMemeKey(key) && !isMotivationKey(key)) return notFound();
  const obj = await env.MEMES.get(key);
  if (!obj) return notFound();
  const headers = {
    "Content-Type": obj.httpMetadata?.contentType || "image/webp",
    "Cache-Control": cacheControl,
    ETag: `"${etag}"`,
  };
  if (method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(obj.body, { status: 200, headers });
}

function cacheUntilMidnight(now) {
  return `public, max-age=${secondsUntilBerlinMidnight(now)}`;
}

function corsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
  const allowed = allowedOrigin(origin);
  if (allowed) headers["Access-Control-Allow-Origin"] = allowed;
  return headers;
}

function allowedOrigin(origin) {
  if (!origin) return "";
  if (origin === "https://eingangphysics.com") return origin;
  try {
    const url = new URL(origin);
    if (
      (url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
      (url.protocol === "http:" || url.protocol === "https:")
    ) {
      return origin;
    }
  } catch {
    return "";
  }
  return "";
}

function withCors(response, cors) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(cors)) headers.set(key, value);
  return new Response(response.body, { status: response.status, headers });
}

function notFound() {
  return new Response("Not found", {
    status: 404,
    headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
  });
}

function isMemeKey(key) {
  return typeof key === "string" && MEME_KEY_RE.test(key);
}

function isMotivationKey(key) {
  return typeof key === "string" && MOTIVATION_KEY_RE.test(key);
}

function dayIndex(date) {
  return date.split("-").reduce((sum, part) => sum + Number(part), 0);
}

function motivationSvg(text) {
  const safe = escapeHtml(text);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
<rect width="1080" height="1080" fill="#f5f5f7"/>
<rect x="64" y="64" width="952" height="952" rx="36" fill="#ffffff" stroke="#e0e0e0"/>
<text x="540" y="500" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="42" fill="#1d1d1f">${safe}</text>
<text x="540" y="580" text-anchor="middle" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="28" fill="#6e6e73">Eingang Physics</text>
</svg>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
