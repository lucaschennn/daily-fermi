import { describe, expect, it } from "vitest";
import questions from "@/data/questions.json";
// @ts-expect-error — plain JS module without type declarations
import { validateQuestions } from "../scripts/validate-questions.mjs";

describe("question bank", () => {
  it("passes validation", () => {
    expect(validateQuestions(questions)).toEqual([]);
  });
  it("has at least 60 days of unique content", () => {
    expect(Math.floor(questions.length / 3)).toBeGreaterThanOrEqual(60);
  });
});
