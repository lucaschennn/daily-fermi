"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { formatDateKey, nextResetAt } from "@/lib/date";
import { bucketIndex, summarize, type DistributionSummary, type ScoreCounts } from "@/lib/distribution";
import { formatFriendly } from "@/lib/format";
import { rankTitle, verdict } from "@/lib/scoring";
import { getClientId, saveRecord, type GameRecord } from "@/lib/storage";
import { useCountUp, useNow } from "./hooks";

type DistState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; counts: ScoreCounts; persistent: boolean };

async function fetchDistribution(record: GameRecord): Promise<{ counts: ScoreCounts; persistent: boolean }> {
  if (!record.submitted) {
    const res = await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: record.date,
        clientId: getClientId(),
        guesses: record.results.map((r) => r.guess),
      }),
    });
    if (res.ok) {
      saveRecord({ ...record, submitted: true });
      return res.json();
    }
    if (res.status >= 500) throw new Error(`POST ${res.status}`);
    // 4xx (e.g. the puzzle closed before we could submit): fall through and just read the distribution.
  }
  const res = await fetch(`/api/scores?date=${record.date}`);
  if (!res.ok) throw new Error(`GET ${res.status}`);
  return res.json();
}

export function shareText(record: GameRecord, origin: string): string {
  const marks = record.results.map((r) => verdict(r.points).emoji).join("");
  return `Daily Fermi #${record.puzzleNumber}: ${record.total}/300\n${marks}\n${origin}`;
}

export function Results({
  record,
  focusOnMount,
  onNewDay,
}: {
  record: GameRecord;
  focusOnMount: boolean;
  onNewDay: () => void;
}) {
  const [dist, setDist] = useState<DistState>({ status: "loading" });
  const [toast, setToast] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownTotal = Math.round(useCountUp(record.total, 1100, 200));

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  useEffect(() => {
    let cancelled = false;
    fetchDistribution(record)
      .then((d) => !cancelled && setDist({ status: "ready", counts: d.counts ?? {}, persistent: d.persistent }))
      .catch(() => !cancelled && setDist({ status: "error" }));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [record.date]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const share = async () => {
    const text = shareText(record, window.location.origin);
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setToast("Results copied to clipboard");
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") setToast("Couldn't share. Try copying manually.");
    }
  };

  let summary: DistributionSummary | null = null;
  if (dist.status === "ready") {
    const counts = { ...dist.counts };
    // Make sure your own score is represented even if the server didn't count it (e.g. dev memory store reset).
    if (!counts[String(record.total)]) counts[String(record.total)] = 1;
    summary = summarize(counts, record.total);
  }

  return (
    <div className="stack" style={{ ["--gap" as string]: "1.5rem" }}>
      <section className="card score-hero rise" aria-labelledby="results-heading">
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          Puzzle #{record.puzzleNumber} · {formatDateKey(record.date)}
        </p>
        <h2 id="results-heading" ref={headingRef} tabIndex={-1} style={{ outline: "none", marginTop: "0.5rem" }}>
          <span className="sr-only">
            Your score: {record.total} out of 300. {rankTitle(record.total)}.
          </span>
          <span className="score-total tabular" aria-hidden="true">
            {shownTotal}
            <small> / 300</small>
          </span>
        </h2>
        <p className="rank" aria-hidden="true">
          {rankTitle(record.total)}
        </p>
        <div className="actions" style={{ justifyContent: "center", marginTop: "1.25rem" }}>
          <button type="button" className="btn" onClick={share}>
            Share results <span aria-hidden="true">↗</span>
          </button>
          <Link href="/history" className="btn btn-secondary">
            My history
          </Link>
        </div>
      </section>

      <section className="card stack rise" style={{ ["--d" as string]: 1 }} aria-labelledby="rank-heading">
        <h2 id="rank-heading" className="display-m">
          How everyone did today
        </h2>
        {dist.status === "loading" && (
          <p className="muted" aria-live="polite">
            Loading today&apos;s scores…
          </p>
        )}
        {dist.status === "error" && (
          <p className="muted" role="status">
            We couldn&apos;t reach the scoreboard right now. Your result is saved on this device. Check back later to
            see how you rank.
          </p>
        )}
        {summary && <Distribution summary={summary} myScore={record.total} />}
        {dist.status === "ready" && !dist.persistent && (
          <p className="hint">Development mode: scores are kept in server memory only.</p>
        )}
      </section>

      <section className="card stack rise" style={{ ["--d" as string]: 2 }} aria-labelledby="breakdown-heading">
        <h2 id="breakdown-heading" className="display-m">
          Your answers
        </h2>
        <ol className="result-list">
          {record.results.map((r) => {
            const v = verdict(r.points);
            return (
              <li key={r.id} className="result-row">
                <div>
                  <p className="q">{r.prompt}</p>
                  <p className="muted">
                    You: <strong className="tabular">{formatFriendly(r.guess)}</strong> · Answer:{" "}
                    <strong className="tabular">{formatFriendly(r.answer)}</strong> {r.unit}
                  </p>
                </div>
                <p className={`pts tone-${v.tone}`} aria-label={`${r.points} points, ${v.label}`}>
                  {r.points}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card rise" style={{ ["--d" as string]: 3, textAlign: "center" }} aria-labelledby="next-heading">
        <h2 id="next-heading" className="display-m" style={{ fontSize: "1.15rem" }}>
          Next puzzle in
        </h2>
        <Countdown onDone={onNewDay} />
        <p className="hint">New questions unlock at midnight Eastern Time.</p>
      </section>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

function Distribution({ summary, myScore }: { summary: DistributionSummary; myScore: number }) {
  const max = Math.max(1, ...summary.buckets.map((b) => b.count));
  const mine = bucketIndex(myScore);
  const others = summary.players - 1;
  const headline =
    summary.percentile === null
      ? "You're the first to finish today! Check back later to see how you compare."
      : `You scored higher than ${summary.percentile}% of the ${others.toLocaleString("en-US")} other ${
          others === 1 ? "player" : "players"
        } today.`;

  return (
    <div className="stack">
      <p className="display-m" style={{ fontSize: "1.2rem" }} aria-live="polite">
        {headline}
      </p>
      {summary.average !== null && (
        <p className="muted">
          {summary.players.toLocaleString("en-US")} {summary.players === 1 ? "player" : "players"} · average score{" "}
          {Math.round(summary.average)}
        </p>
      )}
      <figure style={{ margin: 0 }}>
        <div
          className="hist"
          role="img"
          aria-label={`Histogram of today's scores in ranges of 30 points. Your score of ${myScore} is in the ${summary.buckets[mine].start} to ${summary.buckets[mine].end} range. Full numbers are in the table that follows.`}
        >
          {summary.buckets.map((b, i) => {
            const h = (b.count / max) * 100;
            return (
              <div
                key={b.start}
                className={`hist-col${i === mine ? " mine" : ""}`}
                style={{ ["--i" as string]: i }}
                aria-hidden="true"
              >
                <div className="hist-bar" style={{ height: `${Math.max(h, b.count ? 4 : 1.5)}%` }} />
                {i === mine && (
                  <span className="hist-you" style={{ bottom: `calc(${Math.max(h, 4)}% + 4px)` }}>
                    You
                  </span>
                )}
                <span className="hist-tip">
                  {b.start}–{b.end}: {b.count.toLocaleString("en-US")}
                </span>
              </div>
            );
          })}
        </div>
        <div className="hist-axis" aria-hidden="true">
          <span>0</span>
          <span>150</span>
          <span>300 pts</span>
        </div>
        <figcaption className="sr-only">
          <table>
            <caption>Players per score range</caption>
            <thead>
              <tr>
                <th scope="col">Score range</th>
                <th scope="col">Players</th>
              </tr>
            </thead>
            <tbody>
              {summary.buckets.map((b) => (
                <tr key={b.start}>
                  <td>
                    {b.start} to {b.end}
                  </td>
                  <td>{b.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figcaption>
      </figure>
    </div>
  );
}

function Countdown({ onDone }: { onDone: () => void }) {
  const [target] = useState(() => nextResetAt(new Date()).getTime());
  const now = useNow(1000);
  const remaining = Math.max(0, target - now);
  const fired = useRef(false);

  useEffect(() => {
    if (remaining === 0 && !fired.current) {
      fired.current = true;
      onDone();
    }
  }, [remaining, onDone]);

  const s = Math.floor(remaining / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (
    <p className="countdown" role="timer" aria-label={`${Number(hh)} hours and ${Number(mm)} minutes`}>
      {hh}:{mm}:{ss}
    </p>
  );
}
