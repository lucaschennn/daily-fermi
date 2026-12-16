"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { dateKeyFor, formatDateKey } from "@/lib/date";
import { formatFriendly } from "@/lib/format";
import { verdict } from "@/lib/scoring";
import { clearHistory, computeStats, loadHistory, type GameRecord, type PlayerStats } from "@/lib/storage";

export function HistoryView() {
  const [games, setGames] = useState<GameRecord[] | null>(null);
  const [stats, setStats] = useState<PlayerStats | null>(null);

  const refresh = () => {
    const h = loadHistory();
    setGames(Object.values(h).sort((a, b) => (a.date < b.date ? 1 : -1)));
    setStats(computeStats(h, dateKeyFor(new Date())));
  };
  useEffect(refresh, []);

  if (!games || !stats) {
    return (
      <div aria-busy="true">
        <h1 className="sr-only">Your history</h1>
        <div className="skeleton" />
      </div>
    );
  }

  return (
    <div className="stack" style={{ ["--gap" as string]: "1.5rem" }}>
      <header className="rise">
        <h1 className="display-l">Your history</h1>
        <p className="muted">Saved in this browser only. Nothing here leaves your device.</p>
      </header>

      {games.length === 0 ? (
        <section className="card empty rise stack">
          <p className="display-m">No games yet</p>
          <p className="muted">Finish today&apos;s puzzle and it will show up here.</p>
          <p>
            <Link href="/" className="btn">
              Play today&apos;s puzzle
            </Link>
          </p>
        </section>
      ) : (
        <>
          <section className="card stack rise" style={{ ["--d" as string]: 1 }} aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="display-m">
              Stats
            </h2>
            <dl className="stats-grid" style={{ margin: 0 }}>
              {[
                ["Played", stats.played],
                ["Average", stats.average],
                ["Best", stats.best],
                ["Streak", stats.currentStreak],
                ["Longest streak", stats.maxStreak],
              ].map(([label, value]) => (
                <div className="stat" key={label}>
                  <dt className="stat-label">{label}</dt>
                  <dd className="stat-value tabular" style={{ margin: 0 }}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <RecentChart games={games.slice(0, 14).reverse()} />
          </section>

          <section className="stack rise" style={{ ["--d" as string]: 2 }} aria-labelledby="games-heading">
            <h2 id="games-heading" className="display-m">
              All games
            </h2>
            <ul className="game-list">
              {games.map((g) => (
                <li key={g.date}>
                  <details className="game-item">
                    <summary>
                      <span>
                        <strong>#{g.puzzleNumber}</strong> · {formatDateKey(g.date, "short")} ·{" "}
                        <strong className="tabular">{g.total}</strong> / 300{" "}
                        <span aria-hidden="true">{g.results.map((r) => verdict(r.points).emoji).join("")}</span>
                      </span>
                      <span className="game-meter" aria-hidden="true">
                        <span style={{ width: `${(g.total / 300) * 100}%` }} />
                      </span>
                    </summary>
                    <div className="game-detail">
                      <table className="table">
                        <caption className="sr-only">
                          Answers for puzzle #{g.puzzleNumber}
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Question</th>
                            <th scope="col" className="num">
                              You
                            </th>
                            <th scope="col" className="num">
                              Answer
                            </th>
                            <th scope="col" className="num">
                              Pts
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {g.results.map((r) => (
                            <tr key={r.id}>
                              <td>
                                {r.prompt} <span className="muted">({r.unit})</span>
                              </td>
                              <td className="num">{formatFriendly(r.guess)}</td>
                              <td className="num">{formatFriendly(r.answer)}</td>
                              <td className="num">
                                <strong>{r.points}</strong>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </section>

          <section className="rise" style={{ ["--d" as string]: 3 }}>
            <button
              type="button"
              className="btn btn-ghost btn-small"
              onClick={() => {
                if (window.confirm("Delete all of your saved games from this browser? This can't be undone.")) {
                  clearHistory();
                  refresh();
                }
              }}
            >
              Clear my history
            </button>
          </section>
        </>
      )}
    </div>
  );
}

function RecentChart({ games }: { games: GameRecord[] }) {
  if (games.length < 2) return null;
  return (
    <figure style={{ margin: 0 }}>
      <figcaption className="stat-label" style={{ marginBottom: "0.5rem" }}>
        Last {games.length} games
      </figcaption>
      <div
        className="hist"
        style={{ gridTemplateColumns: `repeat(${games.length}, minmax(0, 1fr))`, height: 120 }}
        role="img"
        aria-label={`Bar chart of your last ${games.length} scores, oldest first: ${games.map((g) => g.total).join(", ")}. All games are listed below.`}
      >
        {games.map((g, i) => (
          <div key={g.date} className="hist-col mine" style={{ ["--i" as string]: i }} aria-hidden="true">
            <div className="hist-bar" style={{ height: `${Math.max(2, (g.total / 300) * 100)}%` }} />
            <span className="hist-tip">
              #{g.puzzleNumber}: {g.total}
            </span>
          </div>
        ))}
      </div>
      <div className="hist-axis" aria-hidden="true">
        <span>#{games[0].puzzleNumber}</span>
        <span>#{games[games.length - 1].puzzleNumber}</span>
      </div>
    </figure>
  );
}
