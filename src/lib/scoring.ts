/**
 * Scoring works in orders of magnitude, the natural currency of Fermi estimates.
 *
 *   error  = |log10(guess / answer)|            (0 = exact, 1 = off by 10×)
 *   points = round(100 · exp(-½ · (error / σ)²))
 *
 * σ ("sigma") is a per-question tolerance in log10 units, the "scaled standard
 * deviation" around the true value. Being 2× too high costs exactly as much as
 * being 2× too low.
 */
export const DEFAULT_SIGMA = 0.4;
export const MAX_POINTS = 100;

export function orderError(guess: number, answer: number): number {
  return Math.abs(Math.log10(guess / answer));
}

export function scoreGuess(guess: number, answer: number, sigma: number = DEFAULT_SIGMA): number {
  if (!(guess > 0) || !Number.isFinite(guess) || !(answer > 0)) return 0;
  const z = orderError(guess, answer) / sigma;
  return Math.round(MAX_POINTS * Math.exp(-0.5 * z * z));
}

/** How many times off the guess was (always ≥ 1), plus the direction. */
export function missFactor(guess: number, answer: number): { factor: number; direction: "high" | "low" | "exact" } {
  const ratio = guess / answer;
  if (Math.abs(Math.log10(ratio)) < 1e-9) return { factor: 1, direction: "exact" };
  return ratio > 1 ? { factor: ratio, direction: "high" } : { factor: 1 / ratio, direction: "low" };
}

export type Tone = "great" | "good" | "ok" | "poor" | "miss";

export function verdict(points: number): { label: string; tone: Tone; emoji: string } {
  if (points >= 95) return { label: "Bullseye!", tone: "great", emoji: "🎯" };
  if (points >= 70) return { label: "Very close", tone: "good", emoji: "🟢" };
  if (points >= 40) return { label: "Same ballpark", tone: "ok", emoji: "🟡" };
  if (points >= 10) return { label: "Right neighborhood", tone: "poor", emoji: "🟠" };
  return { label: "Way off", tone: "miss", emoji: "🔴" };
}

export function rankTitle(total: number, max = 300): string {
  const r = total / max;
  if (r >= 0.9) return "Fermi Laureate";
  if (r >= 0.75) return "Order-of-Magnitude Oracle";
  if (r >= 0.55) return "Back-of-the-Envelope Pro";
  if (r >= 0.35) return "Promising Estimator";
  if (r >= 0.15) return "Ballpark Wanderer";
  return "Bold Guesser";
}
