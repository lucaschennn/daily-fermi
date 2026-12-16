/**
 * Day boundaries for the game. A new puzzle unlocks at midnight in New York
 * (Eastern Time; EST in winter, EDT in summer). Date keys are "YYYY-MM-DD".
 */
export const GAME_TIME_ZONE = "America/New_York";

const DAY_MS = 86_400_000;
const KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: GAME_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function zonedParts(date: Date) {
  const out: Record<string, number> = {};
  for (const p of partsFormatter.formatToParts(date)) {
    if (p.type !== "literal") out[p.type] = Number(p.value);
  }
  return out as { year: number; month: number; day: number; hour: number; minute: number; second: number };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function isDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !KEY_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}

/** The game's date key (Eastern Time) for a given instant. */
export function dateKeyFor(instant: Date = new Date()): string {
  const p = zonedParts(instant);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

function keyToUtcMs(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function addDays(key: string, days: number): string {
  const t = new Date(keyToUtcMs(key) + days * DAY_MS);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

/** Whole days from `from` to `to` (positive when `to` is later). */
export function daysBetween(from: string, to: string): number {
  return Math.round((keyToUtcMs(to) - keyToUtcMs(from)) / DAY_MS);
}

/** The UTC instant at which the given Eastern date begins (handles DST). */
export function startOfGameDay(key: string): Date {
  const target = keyToUtcMs(key); // midnight "wall clock", expressed as if UTC
  let guess = target + 5 * 3_600_000; // EST is UTC-5; refine for DST below
  for (let i = 0; i < 3; i++) {
    const p = zonedParts(new Date(guess));
    const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = wall - target;
    if (diff === 0) break;
    guess -= diff;
  }
  return new Date(guess);
}

/** The instant the next puzzle unlocks. */
export function nextResetAt(now: Date = new Date()): Date {
  return startOfGameDay(addDays(dateKeyFor(now), 1));
}

/** "Saturday, December 5, 2026" — formatted from the key itself so it never shifts by time zone. */
export function formatDateKey(key: string, style: "long" | "short" = "long"): string {
  const opts: Intl.DateTimeFormatOptions =
    style === "long"
      ? { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }
      : { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat("en-US", opts).format(new Date(keyToUtcMs(key)));
}
