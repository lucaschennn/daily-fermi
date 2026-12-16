import { QUESTIONS, type Question } from "./questions";
import { daysBetween } from "./date";

/** Puzzle #1 was published on this (Eastern) date. */
export const LAUNCH_DATE = "2026-12-05";
export const QUESTIONS_PER_DAY = 3;

/**
 * The schedule is a pure function of the date, so every player gets the same
 * three questions without any server involvement.
 *
 * An era freezes how many questions from the bank are in rotation. Appending
 * questions to the bank does NOT change any existing day; to put new questions
 * into rotation, add a new era that starts on a FUTURE date with a larger
 * bankSize (see CLAUDELOG.md → "Adding questions"). Never edit or reorder past eras.
 */
export interface ScheduleEra {
  startDate: string;
  bankSize: number;
  seed: number;
}

export const ERAS: readonly ScheduleEra[] = [
  { startDate: LAUNCH_DATE, bankSize: 223, seed: 0x5eed_f3a1 },
  // 106 questions added; starts the day after era 1's first 74-day cycle ends.
  { startDate: "2027-02-17", bankSize: 329, seed: 0x7a3c_91d5 },
];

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

/**
 * A deterministic ordering of the first `bankSize` questions for one cycle,
 * nudged so each day's trio spans three different categories when possible.
 */
function cycleOrder(bankSize: number, seed: number, cycle: number): number[] {
  const order = Array.from({ length: bankSize }, (_, i) => i);
  const rand = mulberry32(mixSeed(seed, cycle));
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const usable = order.length - (order.length % QUESTIONS_PER_DAY);
  for (let start = 0; start < usable; start += QUESTIONS_PER_DAY) {
    for (let k = start + 1; k < start + QUESTIONS_PER_DAY; k++) {
      const seen = new Set(order.slice(start, k).map((i) => QUESTIONS[i].category));
      if (!seen.has(QUESTIONS[order[k]].category)) continue;
      for (let j = start + QUESTIONS_PER_DAY; j < order.length; j++) {
        if (!seen.has(QUESTIONS[order[j]].category)) {
          [order[k], order[j]] = [order[j], order[k]];
          break;
        }
      }
    }
  }
  return order;
}

const orderCache = new Map<string, number[]>();

export function eraFor(date: string): ScheduleEra {
  let era = ERAS[0];
  for (const e of ERAS) if (daysBetween(e.startDate, date) >= 0) era = e;
  return era;
}

export function puzzleNumber(date: string): number {
  return Math.max(1, daysBetween(LAUNCH_DATE, date) + 1);
}

export function getPuzzle(date: string): Puzzle {
  const era = eraFor(date);
  const dayInEra = Math.max(0, daysBetween(era.startDate, date));
  const daysPerCycle = Math.floor(era.bankSize / QUESTIONS_PER_DAY);
  const cycle = Math.floor(dayInEra / daysPerCycle);
  const slot = dayInEra % daysPerCycle;
  const cacheKey = `${era.startDate}:${cycle}`;
  let order = orderCache.get(cacheKey);
  if (!order) {
    order = cycleOrder(era.bankSize, era.seed, cycle);
    orderCache.set(cacheKey, order);
  }
  const questions = order
    .slice(slot * QUESTIONS_PER_DAY, slot * QUESTIONS_PER_DAY + QUESTIONS_PER_DAY)
    .map((i) => QUESTIONS[i]);
  return { date, number: puzzleNumber(date), questions };
}
