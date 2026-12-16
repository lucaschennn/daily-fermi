/** Global score distribution helpers, shared by the API and the UI. */
export type ScoreCounts = Record<string, number>;

export const BUCKET_WIDTH = 30;
export const BUCKET_COUNT = 10; // 0–29, 30–59, …, 270–300

export interface Bucket {
  start: number;
  end: number;
  count: number;
}

export interface DistributionSummary {
  players: number;
  /** Share of other players you scored above (ties count half), 0–100. null when you're the only one. */
  percentile: number | null;
  buckets: Bucket[];
  average: number | null;
}

export function bucketIndex(score: number): number {
  return Math.min(BUCKET_COUNT - 1, Math.max(0, Math.floor(score / BUCKET_WIDTH)));
}

export function summarize(counts: ScoreCounts, myScore?: number): DistributionSummary {
  const buckets: Bucket[] = Array.from({ length: BUCKET_COUNT }, (_, i) => ({
    start: i * BUCKET_WIDTH,
    end: i === BUCKET_COUNT - 1 ? 300 : i * BUCKET_WIDTH + BUCKET_WIDTH - 1,
    count: 0,
  }));
  let players = 0;
  let sum = 0;
  let below = 0;
  let equal = 0;
  for (const [key, raw] of Object.entries(counts)) {
    const score = Number(key);
    const count = Number(raw);
    if (!Number.isFinite(score) || !Number.isFinite(count) || count <= 0) continue;
    players += count;
    sum += score * count;
    buckets[bucketIndex(score)].count += count;
    if (myScore !== undefined) {
      if (score < myScore) below += count;
      else if (score === myScore) equal += count;
    }
  }
  let percentile: number | null = null;
  if (myScore !== undefined && players > 1) {
    // Exclude yourself (one of the `equal` entries) so a lone top score reads 100%.
    const others = players - 1;
    percentile = Math.round(((below + Math.max(0, equal - 1) * 0.5) / others) * 100);
  }
  return { players, percentile, buckets, average: players ? sum / players : null };
}
