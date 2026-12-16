"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { dateKeyFor, formatDateKey } from "@/lib/date";
import { getPuzzle, QUESTIONS_PER_DAY } from "@/lib/schedule";
import { scoreGuess } from "@/lib/scoring";
import {
  clearProgress,
  loadHistory,
  loadProgress,
  saveProgress,
  saveRecord,
  type GameRecord,
} from "@/lib/storage";
import { QuestionForm } from "./QuestionForm";
import { Reveal } from "./Reveal";
import { Results } from "./Results";

type Phase = "loading" | "intro" | "question" | "reveal" | "results";

export function Game() {
  const [date, setDate] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [guesses, setGuesses] = useState<number[]>([]);
  const [record, setRecord] = useState<GameRecord | null>(null);
  const interacted = useRef(false);

  const puzzle = useMemo(() => (date ? getPuzzle(date) : null), [date]);

  const finish = useCallback((gameDate: string, finalGuesses: number[]) => {
    const p = getPuzzle(gameDate);
    const results = p.questions.map((q, i) => ({
      id: q.id,
      category: q.category,
      prompt: q.prompt,
      unit: q.unit,
      answer: q.answer,
      guess: finalGuesses[i],
      points: scoreGuess(finalGuesses[i], q.answer, q.sigma),
    }));
    const rec: GameRecord = {
      date: gameDate,
      puzzleNumber: p.number,
      results,
      total: results.reduce((s, r) => s + r.points, 0),
      completedAt: new Date().toISOString(),
    };
    saveRecord(rec);
    clearProgress();
    setRecord(rec);
    setPhase("results");
  }, []);

  /** (Re)load state for the current Eastern date: played → results, partial → resume, else intro. */
  const load = useCallback(() => {
    const today = dateKeyFor(new Date());
    setDate(today);
    const played = loadHistory()[today];
    if (played) {
      setRecord(played);
      setPhase("results");
      return;
    }
    const progress = loadProgress(today);
    const saved = progress?.guesses.slice(0, QUESTIONS_PER_DAY) ?? [];
    if (saved.length === QUESTIONS_PER_DAY) {
      finish(today, saved);
      return;
    }
    setGuesses(saved);
    setRecord(null);
    setPhase("intro");
  }, [finish]);

  useEffect(load, [load]);

  if (phase === "loading" || !puzzle || !date) {
    return (
      <div aria-busy="true" aria-live="polite">
        <p className="sr-only">Loading today&apos;s puzzle…</p>
        <div className="skeleton" />
      </div>
    );
  }

  const go = (next: Phase) => {
    interacted.current = true;
    setPhase(next);
  };

  if (phase === "intro") {
    return (
      <Intro
        date={date}
        number={puzzle.number}
        categories={puzzle.questions.map((q) => q.category)}
        answered={guesses.length}
        onStart={() => go("question")}
      />
    );
  }

  const srTitle = <h1 className="sr-only">Daily Fermi puzzle #{puzzle.number}</h1>;

  if (phase === "question") {
    const index = guesses.length;
    return (
      <>
        {srTitle}
        <QuestionForm
          key={puzzle.questions[index].id}
          question={puzzle.questions[index]}
          index={index}
          total={QUESTIONS_PER_DAY}
          onSubmit={(value) => {
            const next = [...guesses, value];
            setGuesses(next);
            saveProgress({ date, guesses: next });
            go("reveal");
          }}
        />
      </>
    );
  }

  if (phase === "reveal") {
    const index = guesses.length - 1;
    const isLast = guesses.length >= QUESTIONS_PER_DAY;
    return (
      <>
        {srTitle}
        <Reveal
          key={puzzle.questions[index].id}
          question={puzzle.questions[index]}
          guess={guesses[index]}
          index={index}
          total={QUESTIONS_PER_DAY}
          isLast={isLast}
          onNext={() => (isLast ? finish(date, guesses) : go("question"))}
        />
      </>
    );
  }

  return (
    <>
      {srTitle}
      {record && <Results record={record} focusOnMount={interacted.current} onNewDay={load} />}
    </>
  );
}

function Intro({
  date,
  number,
  categories,
  answered,
  onStart,
}: {
  date: string;
  number: number;
  categories: string[];
  answered: number;
  onStart: () => void;
}) {
  return (
    <div className="stack" style={{ ["--gap" as string]: "1.5rem" }}>
      <section className="hero rise" aria-labelledby="hero-title">
        <p className="date-badge">
          <span aria-hidden="true">📅</span> Puzzle #{number} · {formatDateKey(date)}
        </p>
        <h1 id="hero-title" className="display-xl" style={{ marginTop: "1rem" }}>
          Estimate <span>anything.</span>
        </h1>
        <p className="hero-sub">
          Three questions. No calculators, no searching. Just your gut, some rough numbers and a little arithmetic.
        </p>
      </section>

      <section className="card stack rise" style={{ ["--d" as string]: 1 }} aria-labelledby="today-title">
        <h2 id="today-title" className="display-m">
          Today&apos;s puzzle
        </h2>
        <p className="eyebrow" aria-label={`Today's topics: ${categories.join(", ")}`}>
          Topics:
          {categories.map((c, i) => (
            <span className="chip" key={`${c}-${i}`}>
              {c}
            </span>
          ))}
        </p>
        <ol className="steps">
          <li>
            <span className="step-num" aria-hidden="true">1</span>
            <span>
              <strong>Read the question</strong> and estimate the answer in the unit shown.
            </span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">2</span>
            <span>
              <strong>Lock in your estimate.</strong> You can&apos;t change it afterward.
            </span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">3</span>
            <span>
              <strong>Score up to 100 points</strong> per question based on how many times off you are. Then see how
              you rank today.
            </span>
          </li>
        </ol>
        <button type="button" className="btn btn-block" onClick={onStart}>
          {answered > 0 ? `Resume: question ${answered + 1} of ${QUESTIONS_PER_DAY}` : "Start today's puzzle"}
          <span aria-hidden="true">→</span>
        </button>
      </section>
    </div>
  );
}
