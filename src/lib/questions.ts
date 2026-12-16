import raw from "@/data/questions.json";

export interface QuestionSource {
  name: string;
  url: string;
}

export interface Question {
  /** Stable slug. Never change an id once it has been scheduled: history entries reference it. */
  id: string;
  category: string;
  prompt: string;
  /** Unit the player answers in, e.g. "kilometers". */
  unit: string;
  /** Ground-truth value (must be > 0, scoring is logarithmic). */
  answer: number;
  /**
   * Tolerance in log10 units (orders of magnitude). One sigma = 10^sigma times off.
   * Smaller = stricter. Defaults to DEFAULT_SIGMA.
   */
  sigma?: number;
  /** Short context shown after the answer is revealed. */
  fact: string;
  source: QuestionSource;
}

export const QUESTIONS: readonly Question[] = raw as Question[];

const BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

export function getQuestion(id: string): Question | undefined {
  return BY_ID.get(id);
}
