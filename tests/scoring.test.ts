import { describe, expect, it } from "vitest";
import { DEFAULT_SIGMA, missFactor, rankTitle, scoreGuess, verdict } from "@/lib/scoring";

describe("scoreGuess", () => {
  it("gives 100 for an exact answer", () => {
    expect(scoreGuess(384400, 384400)).toBe(100);
  });
  it("is symmetric: 2× high scores the same as 2× low", () => {
    expect(scoreGuess(200, 100)).toBe(scoreGuess(50, 100));
  });
  it("matches the documented default curve", () => {
    const pts = [1, 1.5, 2, 3, 5, 10].map((f) => scoreGuess(f, 1, DEFAULT_SIGMA));
    expect(pts).toEqual([100, 91, 75, 49, 22, 4]);
  });
  it("decreases monotonically with error", () => {
    let prev = 101;
    for (let f = 1; f < 1000; f *= 1.3) {
      const p = scoreGuess(f, 1);
      expect(p).toBeLessThanOrEqual(prev);
      prev = p;
    }
  });
  it("respects per-question sigma", () => {
    expect(scoreGuess(1e110, 1e120, 4)).toBeGreaterThan(scoreGuess(1e110, 1e120, 1));
  });
  it("returns 0 for invalid guesses", () => {
    expect(scoreGuess(0, 10)).toBe(0);
    expect(scoreGuess(-5, 10)).toBe(0);
    expect(scoreGuess(Number.NaN, 10)).toBe(0);
    expect(scoreGuess(Infinity, 10)).toBe(0);
  });
});

describe("missFactor / verdict / rank", () => {
  it("reports direction and factor", () => {
    expect(missFactor(300, 100)).toEqual({ factor: 3, direction: "high" });
    expect(missFactor(25, 100)).toEqual({ factor: 4, direction: "low" });
    expect(missFactor(7, 7).direction).toBe("exact");
  });
  it("labels points", () => {
    expect(verdict(100).tone).toBe("great");
    expect(verdict(75).tone).toBe("good");
    expect(verdict(50).tone).toBe("ok");
    expect(verdict(15).tone).toBe("poor");
    expect(verdict(2).tone).toBe("miss");
  });
  it("titles totals", () => {
    expect(rankTitle(300)).toBe("Fermi Laureate");
    expect(rankTitle(0)).toBe("Bold Guesser");
  });
});
