"use client";

import { forwardRef } from "react";
import { DEFAULT_SIGMA, scoreGuess } from "@/lib/scoring";

const EXAMPLES = [1, 1.5, 2, 3, 5, 10];

export const HowToPlay = forwardRef<HTMLDialogElement>(function HowToPlay(_, ref) {
  const close = () => {
    if (ref && typeof ref !== "function") ref.current?.close();
  };
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="howto-title"
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) closes it.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-body stack">
        <div className="dialog-head">
          <h2 id="howto-title" className="display-m">
            How to play
          </h2>
          <button type="button" className="close-btn" onClick={close} aria-label="Close how to play">
            ×
          </button>
        </div>
        <p>
          A <strong>Fermi problem</strong> asks you to estimate something that sounds impossible to know, like how
          many Earths fit inside the Sun, using reasoning and rough numbers.
        </p>
        <ol className="steps">
          <li>
            <span className="step-num" aria-hidden="true">1</span>
            <span>Every day at <strong>midnight Eastern Time</strong> there are three new questions, the same for every player.</span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">2</span>
            <span>
              Type your best estimate. Shorthand works: <code>2.5k</code>, <code>3 million</code>, <code>4e9</code>, or
              pick a multiplier from the list.
            </span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">3</span>
            <span>Each estimate locks in once you submit it. You get up to 100 points per question, 300 per day.</span>
          </li>
        </ol>
        <h3 className="display-m" style={{ fontSize: "1.2rem" }}>
          Scoring
        </h3>
        <p>
          What counts is <strong>how many times off</strong> you are, not the raw difference. Guessing twice the
          answer scores the same as guessing half of it. A typical question scores like this:
        </p>
        <table className="table">
          <caption className="sr-only">Points for a typical question by how many times off the estimate is</caption>
          <thead>
            <tr>
              <th scope="col">Off by</th>
              <th scope="col" className="num">
                Points
              </th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((f) => (
              <tr key={f}>
                <td>{f === 1 ? "Exact" : `${f}×`}</td>
                <td className="num">{scoreGuess(f, 1, DEFAULT_SIGMA)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">
          Questions with well-known answers are scored more strictly. Wildly uncertain ones, like astronomical
          numbers, are scored more generously. The green band on each answer&apos;s ruler shows that question&apos;s
          &ldquo;close&rdquo; zone.
        </p>
        <p className="muted">
          No account is needed. Your history stays in this browser. Only an anonymous total score is sent so you can
          see how you rank against everyone else today.
        </p>
        <button type="button" className="btn btn-block" onClick={close}>
          Got it
        </button>
      </div>
    </dialog>
  );
});
