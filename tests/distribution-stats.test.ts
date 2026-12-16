import { describe, expect, it } from "vitest";
import { summarize } from "@/lib/distribution";
import { computeStats, type GameRecord } from "@/lib/storage";

describe("summarize", () => {
  it("buckets scores and computes a percentile against other players", () => {
    const s = summarize({ "10": 1, "100": 2, "200": 1, "300": 1 }, 200);
    expect(s.players).toBe(5);
    expect(s.buckets[0].count).toBe(1);
    expect(s.buckets[3].count).toBe(2);
    expect(s.buckets[6].count).toBe(1);
    expect(s.buckets[9].count).toBe(1); // 300 lands in the last bucket
    expect(s.percentile).toBe(75); // beat 3 of the 4 others
    expect(s.average).toBe(142);
  });
  it("returns null percentile for the first player", () => {
    expect(summarize({ "150": 1 }, 150).percentile).toBeNull();
  });
  it("counts ties as half", () => {
    expect(summarize({ "100": 3 }, 100).percentile).toBe(50);
  });
  it("ignores junk", () => {
    expect(summarize({ abc: 3, "50": -1 } as Record<string, number>).players).toBe(0);
  });
});

describe("computeStats", () => {
  const rec = (date: string, total: number): GameRecord => ({
    date,
    puzzleNumber: 1,
    results: [],
    total,
    completedAt: "",
  });
  it("tracks streaks and averages", () => {
    const h = {
      "2026-12-01": rec("2026-12-01", 100),
      "2026-12-02": rec("2026-12-02", 200),
      "2026-12-03": rec("2026-12-03", 150),
      "2026-12-05": rec("2026-12-05", 250),
      "2026-12-06": rec("2026-12-06", 50),
    };
    const s = computeStats(h, "2026-12-07");
    expect(s.played).toBe(5);
    expect(s.best).toBe(250);
    expect(s.average).toBe(150);
    expect(s.maxStreak).toBe(3);
    expect(s.currentStreak).toBe(2); // today not played yet, streak alive through yesterday
    expect(computeStats(h, "2026-12-08").currentStreak).toBe(0);
  });
});
