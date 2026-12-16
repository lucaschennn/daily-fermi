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
          A Fermi problem is a question you can&apos;t look up but can reason your way to with rough numbers, like how
          many Earths fit inside the Sun.
        </p>
        <ol className="steps">
          <li>
            <span className="step-num" aria-hidden="true">1</span>
            <span>Three new questions every day at midnight Eastern. Everyone gets the same ones.</span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">2</span>
            <span>
              Type a number. <code>2.5k</code>, <code>3 million</code> and <code>4e9</code> all work, or pick a
              multiplier from the dropdown.
            </span>
          </li>
          <li>
            <span className="step-num" aria-hidden="true">3</span>
            <span>You can&apos;t change a guess after submitting it. Each question is worth up to 100 points.</span>
          </li>
        </ol>
        <h3 className="display-m" style={{ fontSize: "1.2rem" }}>
          Scoring
        </h3>
        <p>
          Scoring goes by ratio, not difference: guessing double the answer scores the same as guessing half. For a
          typical question:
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
          Some questions are graded tighter than others. The green band on the answer ruler is the range worth 60+
          points.
        </p>
        <p className="muted">
          There&apos;s no sign-up. Your past games are saved in this browser, and your score is added to the day&apos;s
          chart without your name.
        </p>
        <button type="button" className="btn btn-block" onClick={close}>
          Close
        </button>
      </div>
    </dialog>
  );
});
