import { describe, expect, it } from "vitest";
import { addDays } from "@/lib/date";
import { QUESTIONS } from "@/lib/questions";
import {
  daysPerCycle,
  ERAS,
  FERMI_PER_DAY,
  getPuzzle,
  isPoolEra,
  LAUNCH_DATE,
  puzzleNumber,
  QUESTIONS_PER_DAY,
  type PoolEra,
} from "@/lib/schedule";
import era1Puzzles from "./fixtures/era1-puzzles.json";

const BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
const poolEras = ERAS.filter(isPoolEra);

describe("schedule", () => {
  it("eras are valid and start in order", () => {
    for (const e of ERAS) {
      if (isPoolEra(e)) {
        for (const id of [...e.fermi, ...e.recall]) expect(BY_ID.has(id), id).toBe(true);
        expect(new Set([...e.fermi, ...e.recall]).size).toBe(e.fermi.length + e.recall.length);
      } else {
        expect(e.bankSize).toBeLessThanOrEqual(QUESTIONS.length);
      }
    }
    for (let i = 1; i < ERAS.length; i++) expect(ERAS[i].startDate > ERAS[i - 1].startDate).toBe(true);
  });

  it("never changes a puzzle that was already scheduled (era 1 snapshot)", () => {
    for (const [date, ids] of Object.entries(era1Puzzles)) {
      expect(getPuzzle(date).questions.map((q) => q.id), date).toEqual(ids);
    }
  });

  it("is deterministic regardless of the order days are computed", () => {
    const date = addDays(ERAS[ERAS.length - 1].startDate, 400);
    const a = getPuzzle(date).questions.map((q) => q.id);
    for (let d = 0; d < 30; d++) getPuzzle(addDays(ERAS[ERAS.length - 1].startDate, d));
    expect(getPuzzle(date).questions.map((q) => q.id)).toEqual(a);
  });

  it("numbers puzzles from launch", () => {
    expect(puzzleNumber(LAUNCH_DATE)).toBe(1);
    expect(puzzleNumber(addDays(LAUNCH_DATE, 9))).toBe(10);
  });

  it("serves three distinct questions every day for 5 years", () => {
    for (let d = 0; d < 365 * 5; d++) {
      const p = getPuzzle(addDays(LAUNCH_DATE, d));
      expect(p.questions).toHaveLength(QUESTIONS_PER_DAY);
      expect(new Set(p.questions.map((q) => q.id)).size).toBe(QUESTIONS_PER_DAY);
      for (const q of p.questions) expect(q).toBeDefined();
    }
  });

  it("never repeats a question within era 1's first cycle", () => {
    const perCycle = daysPerCycle(ERAS[0]);
    const seen = new Set<string>();
    for (let d = 0; d < perCycle; d++) {
      for (const q of getPuzzle(addDays(LAUNCH_DATE, d)).questions) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
      }
    }
    expect(seen.size).toBe(perCycle * QUESTIONS_PER_DAY);
  });

  it("mixes categories within a day", () => {
    let mixed = 0;
    const days = 365;
    for (let d = 0; d < days; d++) {
      const cats = new Set(getPuzzle(addDays(LAUNCH_DATE, d)).questions.map((q) => q.category));
      if (cats.size === QUESTIONS_PER_DAY) mixed++;
    }
    expect(mixed / days).toBeGreaterThan(0.95);
  });
});

describe.each(poolEras.map((e) => [e.startDate, e] as [string, PoolEra]))("pool era from %s", (start, era) => {
  const fermi = new Set(era.fermi);
  const recall = new Set(era.recall);

  it("gives every day two fermi questions and one recall question", () => {
    for (let d = 0; d < 730; d++) {
      const ids = getPuzzle(addDays(start, d)).questions.map((q) => q.id);
      expect(ids.filter((id) => fermi.has(id))).toHaveLength(FERMI_PER_DAY);
      expect(ids.filter((id) => recall.has(id))).toHaveLength(QUESTIONS_PER_DAY - FERMI_PER_DAY);
    }
  });

  it("uses every fermi question once per fermi cycle", () => {
    const perCycle = daysPerCycle(era);
    const seen: string[] = [];
    for (let d = 0; d < perCycle; d++) {
      seen.push(...getPuzzle(addDays(start, d)).questions.map((q) => q.id).filter((id) => fermi.has(id)));
    }
    expect(new Set(seen).size).toBe(seen.length);
    expect(seen.length).toBe(perCycle * FERMI_PER_DAY);
  });

  it("uses every recall question exactly once per recall cycle", () => {
    for (const cycle of [0, 1]) {
      const seen: string[] = [];
      for (let d = 0; d < era.recall.length; d++) {
        const day = addDays(start, cycle * era.recall.length + d);
        seen.push(...getPuzzle(day).questions.map((q) => q.id).filter((id) => recall.has(id)));
      }
      expect(new Set(seen)).toEqual(recall);
    }
  });

  it("produces different pairs in different cycles", () => {
    const first = getPuzzle(start).questions.map((q) => q.id).join();
    const next = getPuzzle(addDays(start, daysPerCycle(era))).questions.map((q) => q.id).join();
    expect(first).not.toBe(next);
  });
});
