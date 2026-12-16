/**
 * Client-side persistence (localStorage). Everything is namespaced and versioned
 * so a future schema change can migrate cleanly.
 */
import { addDays } from "./date";

const NS = "daily-fermi:v1";
const HISTORY_KEY = `${NS}:history`;
const PROGRESS_KEY = `${NS}:progress`;
const CLIENT_KEY = `${NS}:client-id`;

export interface QuestionResult {
  id: string;
  category: string;
  prompt: string;
  unit: string;
  answer: number;
  guess: number;
  points: number;
}

export interface GameRecord {
  date: string;
  puzzleNumber: number;
  results: QuestionResult[];
  total: number;
  completedAt: string;
  /** True once the score has been accepted by the global stats API. */
  submitted?: boolean;
}

export interface Progress {
  date: string;
  guesses: number[];
}

export type History = Record<string, GameRecord>;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or disabled: the game still works for this session */
  }
}

export function loadHistory(): History {
  const h = read<History>(HISTORY_KEY, {});
  return h && typeof h === "object" ? h : {};
}

export function saveRecord(record: GameRecord): void {
  const h = loadHistory();
  h[record.date] = record;
  write(HISTORY_KEY, h);
}

export function clearHistory(): void {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    /* ignore */
  }
}

export function loadProgress(date: string): Progress | null {
  const p = read<Progress | null>(PROGRESS_KEY, null);
  return p && p.date === date && Array.isArray(p.guesses) ? p : null;
}

export function saveProgress(p: Progress): void {
  write(PROGRESS_KEY, p);
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    /* ignore */
  }
}

/** Anonymous, random per-browser id, used only so the server counts one score per player per day. */
export function getClientId(): string {
  let id = read<string | null>(CLIENT_KEY, null);
  if (!id || typeof id !== "string") {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
            (Number(c) ^ (Math.random() * 16) >> (Number(c) / 4)).toString(16),
          );
    write(CLIENT_KEY, id);
  }
  return id;
}

export interface PlayerStats {
  played: number;
  average: number;
  best: number;
  currentStreak: number;
  maxStreak: number;
}

export function computeStats(history: History, today: string): PlayerStats {
  const dates = Object.keys(history).sort();
  const totals = dates.map((d) => history[d].total);
  let maxStreak = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of dates) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    maxStreak = Math.max(maxStreak, run);
    prev = d;
  }
  // Current streak counts back from today, or from yesterday if today isn't played yet.
  let currentStreak = 0;
  let cursor = history[today] ? today : addDays(today, -1);
  while (history[cursor]) {
    currentStreak++;
    cursor = addDays(cursor, -1);
  }
  return {
    played: dates.length,
    average: totals.length ? Math.round(totals.reduce((a, b) => a + b, 0) / totals.length) : 0,
    best: totals.length ? Math.max(...totals) : 0,
    currentStreak,
    maxStreak,
  };
}
