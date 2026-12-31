const BERLIN = "Europe/Berlin";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function berlinDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: BERLIN,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isIsoDate(value) {
  if (!DATE_RE.test(value || "")) return false;
  const [year, month, day] = value.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year &&
    utc.getUTCMonth() === month - 1 &&
    utc.getUTCDate() === day
  );
}

export function isFutureDate(date, now = new Date()) {
  return date > berlinDate(now);
}

export function secondsUntilBerlinMidnight(now = new Date()) {
  const start = now.getTime();
  const today = berlinDate(now);
  let lo = start;
  let hi = start + 26 * 60 * 60 * 1000;
  while (hi - lo > 250) {
    const mid = Math.floor((lo + hi) / 2);
    if (berlinDate(new Date(mid)) === today) lo = mid;
    else hi = mid;
  }
  return Math.max(1, Math.ceil((hi - start) / 1000));
}

export function pastDates(schedule, today) {
  return Object.keys(schedule || {})
    .filter((date) => isIsoDate(date) && date <= today && schedule[date])
    .sort();
}

export function mostRecentOnOrBefore(schedule, today) {
  const dates = pastDates(schedule, today);
  return dates.length ? dates[dates.length - 1] : null;
}
