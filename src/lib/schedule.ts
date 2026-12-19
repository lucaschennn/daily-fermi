import { QUESTIONS, type Question } from "./questions";
import { daysBetween } from "./date";
import rotation20261220 from "@/data/rotation-2026-12-20.json";

/** Puzzle #1 was published on this (Eastern) date. */
export const LAUNCH_DATE = "2026-12-05";
export const QUESTIONS_PER_DAY = 3;

/**
 * The schedule is a pure function of the date, so every player gets the same
 * three questions without any server involvement.
 *
 * An era freezes which questions are in rotation from its startDate on. Never
 * edit or reorder past eras: that would change past puzzles and their score
 * distributions. To change the rotation, add a new era that starts on a FUTURE
 * date (see README → "Adding questions").
 *
 * - Bank eras rotate through the first `bankSize` questions of the bank.
 * - Pool eras draw from two frozen lists of question ids: `fermi` (questions you
 *   can reason your way to) and `recall` (questions you either know or don't).
 *   Each day gets FERMI_PER_DAY from `fermi` and the rest from `recall`, so no
 *   day is all trivia. The two lists cycle independently.
 */
export interface BankEra {
  startDate: string;
  seed: number;
  bankSize: number;
}

export interface PoolEra {
  startDate: string;
  seed: number;
  fermi: readonly string[];
  recall: readonly string[];
}

export type ScheduleEra = BankEra | PoolEra;

export const FERMI_PER_DAY = 2;

export const ERAS: readonly ScheduleEra[] = [
  { startDate: LAUNCH_DATE, bankSize: 223, seed: 0x5eed_f3a1 },
  // Puzzles #1–#15 (2026-12-05 to 2026-12-19) used era 1; they're pinned by a snapshot test.
  { startDate: "2026-12-20", seed: 0x7a3c_91d5, ...rotation20261220 },
];

export function isPoolEra(era: ScheduleEra): era is PoolEra {
  return "fermi" in era;
}

export interface Puzzle {
  date: string;
  number: number;
  questions: Question[];
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mixSeed(seed: number, cycle: number): number {
  let h = (seed ^ Math.imul(cycle + 1, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}

const INDEX_BY_ID = new Map(QUESTIONS.map((q, i) => [q.id, i]));

function indexOf(id: string): number {
  const i = INDEX_BY_ID.get(id);
  if (i === undefined) throw new Error(`Schedule references unknown question "${id}"`);
  return i;
}

const category = (i: number) => QUESTIONS[i].category;

function shuffled(items: readonly number[], seed: number, cycle: number): number[] {
  const order = [...items];
  const rand = mulberry32(mixSeed(seed, cycle));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Swaps later items forward so each group of `size` spans different categories when possible. */
function mixCategories(order: number[], size: number): number[] {
  const usable = order.length - (order.length % size);
  for (let start = 0; start < usable; start += size) {
    for (let k = start + 1; k < start + size; k++) {
      const seen = new Set(order.slice(start, k).map(category));
      if (!seen.has(category(order[k]))) continue;
      for (let j = start + size; j < order.length; j++) {
        if (!seen.has(category(order[j]))) {
          [order[k], order[j]] = [order[j], order[k]];
          break;
        }
      }
    }
  }
  return order;
}

const cache = new Map<string, number[]>();

function cached(key: string, build: () => number[]): number[] {
  let value = cache.get(key);
  if (!value) {
    value = build();
    cache.set(key, value);
  }
  return value;
}

export function eraFor(date: string): ScheduleEra {
  let era = ERAS[0];
  for (const e of ERAS) if (daysBetween(e.startDate, date) >= 0) era = e;
  return era;
}

export function puzzleNumber(date: string): number {
  return Math.max(1, daysBetween(LAUNCH_DATE, date) + 1);
}

/** Days before any question repeats in this era (for pool eras, before a `fermi` question repeats). */
export function daysPerCycle(era: ScheduleEra): number {
  return isPoolEra(era)
    ? Math.floor(era.fermi.length / FERMI_PER_DAY)
    : Math.floor(era.bankSize / QUESTIONS_PER_DAY);
}

function bankDay(era: BankEra, dayInEra: number): number[] {
  const perCycle = daysPerCycle(era);
  const cycle = Math.floor(dayInEra / perCycle);
  const slot = dayInEra % perCycle;
  const order = cached(`${era.startDate}:${cycle}`, () =>
    mixCategories(
      shuffled(
        Array.from({ length: era.bankSize }, (_, i) => i),
        era.seed,
        cycle,
      ),
      QUESTIONS_PER_DAY,
    ),
  );
  return order.slice(slot * QUESTIONS_PER_DAY, slot * QUESTIONS_PER_DAY + QUESTIONS_PER_DAY);
}

function fermiPair(era: PoolEra, dayInEra: number): number[] {
  const perCycle = daysPerCycle(era);
  const cycle = Math.floor(dayInEra / perCycle);
  const slot = dayInEra % perCycle;
  const order = cached(`${era.startDate}:fermi:${cycle}`, () =>
    mixCategories(shuffled(era.fermi.map(indexOf), era.seed, cycle), FERMI_PER_DAY),
  );
  return order.slice(slot * FERMI_PER_DAY, slot * FERMI_PER_DAY + FERMI_PER_DAY);
}

const RECALL_LOOKAHEAD = 8;

/**
 * The recall question for every day of one recall cycle, chosen in a single
 * deterministic pass: each day takes the next unused question in the cycle's
 * shuffle whose category differs from that day's fermi pair (looking a few
 * places ahead), so every recall question is still used exactly once per cycle.
 */
function recallCycle(era: PoolEra, cycle: number): number[] {
  return cached(`${era.startDate}:recall:${cycle}`, () => {
    const remaining = shuffled(era.recall.map(indexOf), era.seed ^ 0x9e3779b9, cycle);
    const firstDay = cycle * era.recall.length;
    const picks: number[] = [];
    for (let d = 0; d < era.recall.length; d++) {
      const taken = new Set(fermiPair(era, firstDay + d).map(category));
      let at = 0;
      for (let j = 0; j < Math.min(remaining.length, RECALL_LOOKAHEAD); j++) {
        if (!taken.has(category(remaining[j]))) {
          at = j;
          break;
        }
      }
      picks.push(remaining.splice(at, 1)[0]);
    }
    return picks;
  });
}

function poolDay(era: PoolEra, dayInEra: number): number[] {
  const day = fermiPair(era, dayInEra);
  if (QUESTIONS_PER_DAY - FERMI_PER_DAY !== 1 || era.recall.length === 0) return day;
  const recall = recallCycle(era, Math.floor(dayInEra / era.recall.length))[dayInEra % era.recall.length];
  // Vary where the trivia question sits so it isn't always last.
  return [...day.slice(0, dayInEra % QUESTIONS_PER_DAY), recall, ...day.slice(dayInEra % QUESTIONS_PER_DAY)];
}

export function getPuzzle(date: string): Puzzle {
  const era = eraFor(date);
  const dayInEra = Math.max(0, daysBetween(era.startDate, date));
  const indices = isPoolEra(era) ? poolDay(era, dayInEra) : bankDay(era, dayInEra);
  return { date, number: puzzleNumber(date), questions: indices.map((i) => QUESTIONS[i]) };
}
