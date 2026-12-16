"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Question } from "@/lib/questions";
import { formatFriendly, formatFull, parseEstimate, SCALES } from "@/lib/format";
import { Progress } from "./Progress";

const MAX_VALUE = 1e250;

export function QuestionForm({
  question,
  index,
  total,
  onSubmit,
}: {
  question: Question;
  index: number;
  total: number;
  onSubmit: (value: number) => void;
}) {
  const [text, setText] = useState("");
  const [scale, setScale] = useState("one");
  const [exp, setExp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: false });
  }, []);

  const base = parseEstimate(text);
  const scaleExp = scale === "sci" ? (exp.trim() === "" ? 0 : Number(exp)) : (SCALES.find((s) => s.id === scale)?.exp ?? 0);
  const value =
    base !== null && Number.isFinite(scaleExp) && Number.isInteger(scaleExp) ? base * Math.pow(10, scaleExp) : null;
  const valid = value !== null && Number.isFinite(value) && value > 0 && value < MAX_VALUE;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || value === null) {
      setError(
        text.trim() === ""
          ? "Enter an estimate first. Any positive number works."
          : "That isn't a number we can read. Try something like 250, 3.5 million or 4e9.",
      );
      inputRef.current?.focus();
      return;
    }
    onSubmit(value);
  };

  const full = valid && value !== null ? formatFull(value) : null;
  const friendly = valid && value !== null ? formatFriendly(value) : null;

  return (
    <form className="card stack rise" onSubmit={submit} noValidate aria-labelledby={`${id}-prompt`}>
      <div className="eyebrow" style={{ justifyContent: "space-between" }}>
        <span>
          Question {index + 1} of {total} <span className="chip">{question.category}</span>
        </span>
        <Progress index={index} total={total} />
      </div>

      <h2 id={`${id}-prompt`} className="question-prompt">
        {question.prompt}
      </h2>

      <div>
        <label className="field-label" htmlFor={`${id}-estimate`}>
          Your estimate, in <span style={{ color: "var(--primary)" }}>{question.unit}</span>
        </label>
        <div className="estimate-row">
          <input
            ref={inputRef}
            id={`${id}-estimate`}
            className="input tabular"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            placeholder="e.g. 2,500"
            value={text}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-hint ${id}-preview${error ? ` ${id}-error` : ""}`}
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
          />
          <div>
            <label className="sr-only" htmlFor={`${id}-scale`}>
              Multiplier
            </label>
            <select
              id={`${id}-scale`}
              className="select"
              value={scale}
              onChange={(e) => {
                setScale(e.target.value);
                setError(null);
              }}
            >
              {SCALES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
              <option value="sci">× 10ⁿ (scientific)</option>
            </select>
          </div>
        </div>
      </div>

      {scale === "sci" && (
        <div className="exp-row">
          <label htmlFor={`${id}-exp`}>× 10 to the power of</label>
          <input
            id={`${id}-exp`}
            className="input tabular"
            type="number"
            inputMode="numeric"
            step={1}
            min={-30}
            max={240}
            placeholder="n"
            value={exp}
            onChange={(e) => {
              setExp(e.target.value);
              setError(null);
            }}
          />
        </div>
      )}

      <p id={`${id}-hint`} className="hint">
        Shorthand works too: <code>40k</code>, <code>2.5 million</code>, <code>3e9</code>, <code>6 x 10^23</code>.
      </p>

      <output id={`${id}-preview`} className="preview" aria-live="polite" htmlFor={`${id}-estimate ${id}-scale`}>
        {full ? (
          <>
            You&apos;re guessing <strong className="tabular">{full}</strong> {question.unit}
            {friendly && friendly !== full ? <span className="muted"> ({friendly})</span> : null}
          </>
        ) : text.trim() ? (
          <span className="muted">Keep typing: we can&apos;t read that as a number yet.</span>
        ) : (
          <span className="muted">Your estimate will appear here.</span>
        )}
      </output>

      {error && (
        <p id={`${id}-error`} className="error-text" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-block">
        Lock in estimate <span aria-hidden="true">🔒</span>
      </button>
    </form>
  );
}
