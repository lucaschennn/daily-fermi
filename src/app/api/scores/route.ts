import { NextResponse, type NextRequest } from "next/server";
import { addDays, dateKeyFor, isDateKey } from "@/lib/date";
import { getPuzzle, LAUNCH_DATE, QUESTIONS_PER_DAY } from "@/lib/schedule";
import { scoreGuess } from "@/lib/scoring";
import { getScoreStore } from "@/lib/score-store";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NO_STORE = { "Cache-Control": "no-store" };

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: NO_STORE });
}

/** Only today's puzzle (and yesterday's, for players who started before midnight) accept scores. */
function isOpenDate(date: string): boolean {
  const today = dateKeyFor(new Date());
  return date === today || date === addDays(today, -1);
}

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? dateKeyFor(new Date());
  if (!isDateKey(date) || date < LAUNCH_DATE || date > dateKeyFor(new Date())) return bad("Invalid date");
  try {
    const store = getScoreStore();
    const counts = await store.counts(date);
    return NextResponse.json({ date, counts, persistent: store.persistent }, { headers: NO_STORE });
  } catch (err) {
    console.error("[scores] GET failed", err);
    return bad("Score service unavailable", 503);
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Body must be JSON");
  }
  const { date, clientId, guesses } = (body ?? {}) as Record<string, unknown>;
  if (!isDateKey(date) || !isOpenDate(date)) return bad("This puzzle is no longer accepting scores");
  if (typeof clientId !== "string" || !UUID_RE.test(clientId)) return bad("Invalid client id");
  if (
    !Array.isArray(guesses) ||
    guesses.length !== QUESTIONS_PER_DAY ||
    !guesses.every((g) => typeof g === "number" && Number.isFinite(g) && g > 0)
  ) {
    return bad("Expected three positive numeric guesses");
  }

  // The server recomputes the score from the guesses; it never trusts a client-sent total.
  const puzzle = getPuzzle(date);
  const total = puzzle.questions.reduce((sum, q, i) => sum + scoreGuess(guesses[i] as number, q.answer, q.sigma), 0);

  try {
    const store = getScoreStore();
    const { accepted, counts } = await store.record(date, clientId.toLowerCase(), total);
    return NextResponse.json({ date, total, accepted, counts, persistent: store.persistent }, { headers: NO_STORE });
  } catch (err) {
    console.error("[scores] POST failed", err);
    return bad("Score service unavailable", 503);
  }
}
