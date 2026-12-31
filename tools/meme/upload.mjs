#!/usr/bin/env node
/**
 * Convert a folder of images to WebP, upload to private R2 with random keys,
 * and append them to schedule.json on the next free Europe/Berlin dates.
 */
import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const WORKER_DIR = join(ROOT, "worker/meme");
const BUCKET = process.env.MEME_R2_BUCKET || "eingang-memes";
const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);

function usage() {
  console.error("Usage: node tools/meme/upload.mjs <folder> [--local] [--start YYYY-MM-DD|today|yesterday]");
  process.exit(1);
}

function berlinDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function addDays(iso, delta) {
  const [year, month, day] = iso.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + delta));
  return utc.toISOString().slice(0, 10);
}

function parseArgs(argv) {
  const args = { folder: null, local: false, start: null };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--local") args.local = true;
    else if (token === "--start") args.start = argv[++i];
    else if (!args.folder) args.folder = token;
    else usage();
  }
  if (!args.folder) usage();
  return args;
}

function wrangler(args, local) {
  const extra = local ? ["--local", "--persist-to", join(WORKER_DIR, ".wrangler/state")] : ["--remote"];
  const result = spawnSync("npx", ["wrangler", ...args, ...extra], {
    cwd: WORKER_DIR,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `wrangler ${args.join(" ")} failed`);
  }
  return result.stdout;
}

function convertToWebp(src, dest) {
  const py = `
from PIL import Image
im = Image.open(${JSON.stringify(src)}).convert("RGB")
im.save(${JSON.stringify(dest)}, "WEBP", quality=86, method=6)
`;
  const result = spawnSync("python3", ["-c", py], { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(result.stderr || "webp conversion failed; install pillow");
  }
}

function readSchedule(tmp, local) {
  const file = join(tmp, "schedule.json");
  try {
    wrangler(["r2", "object", "get", `${BUCKET}/schedule.json`, "--file", file], local);
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}

function putObject(key, file, local, contentType) {
  wrangler(
    ["r2", "object", "put", `${BUCKET}/${key}`, "--file", file, "--content-type", contentType],
    local,
  );
}

function nextFreeDate(schedule, start) {
  let date = start;
  while (schedule[date]) date = addDays(date, 1);
  return date;
}

function resolveStart(flag) {
  const today = berlinDate();
  if (!flag || flag === "today") return today;
  if (flag === "yesterday") return addDays(today, -1);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(flag)) usage();
  return flag;
}

const args = parseArgs(process.argv.slice(2));
const folder = resolve(args.folder);
const files = readdirSync(folder)
  .filter((name) => IMAGE_EXT.has(extname(name).toLowerCase()))
  .sort();
if (!files.length) {
  console.error(`No images found in ${folder}`);
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), "meme-upload-"));
try {
  const schedule = readSchedule(tmp, args.local);
  let cursor = resolveStart(args.start);
  for (const name of files) {
    const src = join(folder, name);
    const key = `memes/${randomUUID()}.webp`;
    const webp = join(tmp, `${randomUUID()}.webp`);
    convertToWebp(src, webp);
    putObject(key, webp, args.local, "image/webp");
    const date = nextFreeDate(schedule, cursor);
    schedule[date] = key;
    cursor = addDays(date, 1);
    console.log(`${date} <- ${name}`);
  }
  const scheduleFile = join(tmp, "schedule.json");
  writeFileSync(scheduleFile, `${JSON.stringify(schedule, null, 2)}\n`);
  putObject("schedule.json", scheduleFile, args.local, "application/json");
  console.log(`Updated schedule.json with ${files.length} meme(s). Keys stay private.`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
