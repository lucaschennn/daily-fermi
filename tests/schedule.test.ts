import { describe, expect, it } from "vitest";
import { addDays } from "@/lib/date";
import { QUESTIONS } from "@/lib/questions";
import { ERAS, getPuzzle, LAUNCH_DATE, puzzleNumber, QUESTIONS_PER_DAY } from "@/lib/schedule";

describe("schedule", () => {
  it("eras never reference more questions than exist, and start in order", () => {
    for (const e of ERAS) expect(e.bankSize).toBeLessThanOrEqual(QUESTIONS.length);
    for (let i = 1; i < ERAS.length; i++) expect(ERAS[i].startDate > ERAS[i - 1].startDate).toBe(true);
  });

  it("is deterministic", () => {
    const a = getPuzzle("2027-01-15").questions.map((q) => q.id);
    const b = getPuzzle("2027-01-15").questions.map((q) => q.id);
    expect(a).toEqual(b);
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

  it("never repeats a question within a cycle", () => {
    const daysPerCycle = Math.floor(ERAS[0].bankSize / QUESTIONS_PER_DAY);
    const seen = new Set<string>();
    for (let d = 0; d < daysPerCycle; d++) {
      for (const q of getPuzzle(addDays(LAUNCH_DATE, d)).questions) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
      }
    }
    expect(seen.size).toBe(daysPerCycle * QUESTIONS_PER_DAY);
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

  it("produces different trios in different cycles", () => {
    const daysPerCycle = Math.floor(ERAS[0].bankSize / QUESTIONS_PER_DAY);
    const first = getPuzzle(LAUNCH_DATE).questions.map((q) => q.id).join();
    const next = getPuzzle(addDays(LAUNCH_DATE, daysPerCycle)).questions.map((q) => q.id).join();
    expect(first).not.toBe(next);
  });
});
