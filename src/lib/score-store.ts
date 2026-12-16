import "server-only";
import type { ScoreCounts } from "./distribution";

/**
 * Server-side storage for the daily score distribution.
 *
 * Production: Upstash Redis over its REST API (free tier is plenty). Install
 * "Upstash for Redis" from the Vercel Marketplace and it injects
 * KV_REST_API_URL / KV_REST_API_TOKEN; UPSTASH_REDIS_REST_* also work.
 *
 * Without credentials (local dev) it falls back to an in-memory map that
 * resets when the server restarts, and reports persistent: false.
 */

const DIST_TTL_S = 60 * 60 * 24 * 400; // keep a day's distribution ~13 months
const SEEN_TTL_S = 60 * 60 * 24 * 3;

const distKey = (date: string) => `fermi:dist:${date}`;
const seenKey = (date: string, clientId: string) => `fermi:seen:${date}:${clientId}`;

// Atomically: count this player once per day, then return the full distribution.
const RECORD_SCRIPT = `
if redis.call('SET', KEYS[1], '1', 'NX', 'EX', ARGV[2]) then
  redis.call('HINCRBY', KEYS[2], ARGV[1], 1)
  redis.call('EXPIRE', KEYS[2], ARGV[3])
  return 1
end
return 0`;

export interface RecordResult {
  accepted: boolean;
  counts: ScoreCounts;
}

export interface ScoreStore {
  readonly persistent: boolean;
  record(date: string, clientId: string, score: number): Promise<RecordResult>;
  counts(date: string): Promise<ScoreCounts>;
}

function pairsToCounts(arr: unknown): ScoreCounts {
  const out: ScoreCounts = {};
  if (Array.isArray(arr)) {
    for (let i = 0; i + 1 < arr.length; i += 2) out[String(arr[i])] = Number(arr[i + 1]);
  } else if (arr && typeof arr === "object") {
    for (const [k, v] of Object.entries(arr)) out[k] = Number(v);
  }
  return out;
}

class UpstashStore implements ScoreStore {
  readonly persistent = true;
  constructor(
    private url: string,
    private token: string,
  ) {}

  private async pipeline(commands: (string | number)[][]): Promise<unknown[]> {
    const res = await fetch(`${this.url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${this.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands.map((c) => c.map(String))),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
    const data = (await res.json()) as Array<{ result?: unknown; error?: string }>;
    return data.map((d) => {
      if (d.error) throw new Error(`Upstash error: ${d.error}`);
      return d.result;
    });
  }

  async record(date: string, clientId: string, score: number): Promise<RecordResult> {
    const [accepted, all] = await this.pipeline([
      ["EVAL", RECORD_SCRIPT, 2, seenKey(date, clientId), distKey(date), score, SEEN_TTL_S, DIST_TTL_S],
      ["HGETALL", distKey(date)],
    ]);
    return { accepted: Number(accepted) === 1, counts: pairsToCounts(all) };
  }

  async counts(date: string): Promise<ScoreCounts> {
    const [all] = await this.pipeline([["HGETALL", distKey(date)]]);
    return pairsToCounts(all);
  }
}

class MemoryStore implements ScoreStore {
  readonly persistent = false;
  private dist = new Map<string, Map<number, number>>();
  private seen = new Set<string>();

  async record(date: string, clientId: string, score: number): Promise<RecordResult> {
    const key = seenKey(date, clientId);
    let accepted = false;
    if (!this.seen.has(key)) {
      this.seen.add(key);
      const d = this.dist.get(date) ?? new Map<number, number>();
      d.set(score, (d.get(score) ?? 0) + 1);
      this.dist.set(date, d);
      accepted = true;
    }
    return { accepted, counts: await this.counts(date) };
  }

  async counts(date: string): Promise<ScoreCounts> {
    const out: ScoreCounts = {};
    for (const [score, n] of this.dist.get(date) ?? []) out[String(score)] = n;
    return out;
  }
}

const globalForStore = globalThis as unknown as { __fermiStore?: ScoreStore };

export function getScoreStore(): ScoreStore {
  if (globalForStore.__fermiStore) return globalForStore.__fermiStore;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  globalForStore.__fermiStore = url && token ? new UpstashStore(url, token) : new MemoryStore();
  return globalForStore.__fermiStore;
}
