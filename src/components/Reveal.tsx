"use client";

import { useEffect, useRef } from "react";
import type { Question } from "@/lib/questions";
import { decadeLabel, formatFactor, formatFriendly, formatFull, superscript } from "@/lib/format";
import { DEFAULT_SIGMA, missFactor, scoreGuess, verdict } from "@/lib/scoring";
import { useCountUp } from "./hooks";
import { Progress } from "./Progress";

export function Reveal({
  question,
  guess,
  index,
  total,
  isLast,
  onNext,
}: {
  question: Question;
  guess: number;
  index: number;
  total: number;
  isLast: boolean;
  onNext: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sigma = question.sigma ?? DEFAULT_SIGMA;
  const points = scoreGuess(guess, question.answer, sigma);
  const v = verdict(points);
  const miss = missFactor(guess, question.answer);
  const shown = useCountUp(question.answer, 900, 150);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const missText =
    miss.direction === "exact" || miss.factor < 1.005
      ? "Spot on"
      : `${formatFactor(miss.factor)} too ${miss.direction}`;

  return (
    <section className="card stack rise" aria-labelledby="reveal-heading">
      <div className="eyebrow" style={{ justifyContent: "space-between" }}>
        <span>
          Question {index + 1} of {total} <span className="chip">{question.category}</span>
        </span>
        <Progress index={index} total={total} done />
      </div>

      <p className="muted">{question.prompt}</p>

      <h2 id="reveal-heading" ref={headingRef} tabIndex={-1} style={{ outline: "none" }}>
        <span className="sr-only">
          The answer is {formatFull(question.answer)} {question.unit}.
        </span>
        <span aria-hidden="true" className="stat-label" style={{ display: "block" }}>
          The answer
        </span>
        <span aria-hidden="true" className="answer-number tabular">
          {formatFriendly(shown)}
        </span>{" "}
        <span aria-hidden="true" className="answer-unit">
          {question.unit}
        </span>
      </h2>

      <div>
        <p className={`points-badge tone-${v.tone}`}>
          <span className="big tabular">{points}</span> pts · {v.label}
        </p>
      </div>

      <div className="compare">
        <div className="stat">
          <p className="stat-label">Your estimate</p>
          <p className="stat-value tabular">{formatFriendly(guess)}</p>
        </div>
        <div className="stat">
          <p className="stat-label">You were</p>
          <p className="stat-value">{missText}</p>
        </div>
      </div>

      <LogRuler guess={guess} answer={question.answer} sigma={sigma} unit={question.unit} />

      <p className="fact">{question.fact}</p>
      <p className="source muted">
        Source:{" "}
        <a href={question.source.url} target="_blank" rel="noopener noreferrer">
          {question.source.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <button type="button" className="btn btn-block" onClick={onNext}>
        {isLast ? "See my results" : "Next question"} <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}

/** Orders-of-magnitude ruler showing the answer, the guess and the question's "close" zone (±1σ). */
export function LogRuler({ guess, answer, sigma, unit }: { guess: number; answer: number; sigma: number; unit: string }) {
  const la = Math.log10(answer);
  const lg = Math.log10(guess);
  let lo = Math.min(la - sigma, lg);
  let hi = Math.max(la + sigma, lg);
  const MIN_SPAN = 3;
  if (hi - lo < MIN_SPAN) {
    const mid = (hi + lo) / 2;
    lo = mid - MIN_SPAN / 2;
    hi = mid + MIN_SPAN / 2;
  }
  const pad = (hi - lo) * 0.1;
  lo -= pad;
  hi += pad;
  const x = (l: number) => ((l - lo) / (hi - lo)) * 100;

  const first = Math.ceil(lo);
  const last = Math.floor(hi);
  const step = Math.max(1, Math.ceil((last - first + 1) / 8));
  const ticks: number[] = [];
  for (let e = Math.ceil(first / step) * step; e <= last; e += step) ticks.push(e);

  const close = Math.abs(x(la) - x(lg)) < 24;
  const miss = missFactor(guess, answer);
  const label =
    `Logarithmic ruler. The answer, ${formatFriendly(answer)} ${unit}, and your estimate, ${formatFriendly(guess)}` +
    (miss.direction === "exact" ? ", match." : `, which is ${formatFactor(miss.factor)} too ${miss.direction}.`) +
    ` The close zone runs from ${formatFriendly(Math.pow(10, la - sigma))} to ${formatFriendly(Math.pow(10, la + sigma))}.`;

  return (
    <figure style={{ margin: 0 }}>
      <div className="ruler" role="img" aria-label={label}>
        <div
          className="ruler-band"
          style={{ left: `${x(la - sigma)}%`, width: `${x(la + sigma) - x(la - sigma)}%` }}
          aria-hidden="true"
        />
        <div className="ruler-axis" aria-hidden="true" />
        {ticks.map((e, i) => (
          <span key={e} aria-hidden="true">
            <span className="ruler-tick" style={{ left: `${x(e)}%` }} />
            <span className={`ruler-tick-label${i % 2 ? " minor" : ""}`} style={{ left: `${x(e)}%` }}>
              {decadeLabel(e)}
            </span>
          </span>
        ))}
        <div className="ruler-marker answer" style={{ left: `${x(la)}%` }} aria-hidden="true">
          <span className="tag">Answer</span>
          <span className="dot" />
        </div>
        <div className={`ruler-marker guess${close ? " stacked" : ""}`} style={{ left: `${x(lg)}%` }} aria-hidden="true">
          <span className="tag">You</span>
          <span className="dot" />
        </div>
      </div>
      <figcaption className="ruler-legend" style={{ marginTop: "0.75rem" }}>
        <span>
          <i className="key key-answer" aria-hidden="true" /> Answer
        </span>
        <span>
          <i className="key key-guess" aria-hidden="true" /> Your estimate
        </span>
        <span>
          <i className="key key-band" aria-hidden="true" /> Close zone (60+ pts)
        </span>
        <span>Each tick is {step === 1 ? "10×" : `10${superscript(step)}×`} the last</span>
      </figcaption>
    </figure>
  );
}
