#!/usr/bin/env node
/**
 * Validates src/data/questions.json. Runs automatically before `npm run build`
 * (so a bad bank can never deploy) and in CI.
 *
 *   node scripts/validate-questions.mjs
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const CATEGORIES = [
  "Space", "Earth", "Society", "Everyday", "Human Body", "Animals",
  "Engineering", "Technology", "Food", "Sports", "History", "Math", "Science",
];

export const KINDS = ["reason", "anchor", "recall"];

const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Returns a list of human-readable problems (empty = valid). */
export function validateQuestions(questions) {
  const errors = [];
  if (!Array.isArray(questions)) return ["questions.json must be an array"];
  const ids = new Set();
  const prompts = new Set();
  questions.forEach((q, i) => {
    const where = `#${i} (${q?.id ?? "no id"})`;
    if (!q || typeof q !== "object") return errors.push(`${where}: not an object`);
    if (typeof q.id !== "string" || !ID_RE.test(q.id)) errors.push(`${where}: id must be a kebab-case slug`);
    if (ids.has(q.id)) errors.push(`${where}: duplicate id`);
    ids.add(q.id);
    for (const f of ["category", "prompt", "unit", "fact"]) {
      if (typeof q[f] !== "string" || !q[f].trim()) errors.push(`${where}: missing ${f}`);
    }
    if (q.category && !CATEGORIES.includes(q.category)) errors.push(`${where}: unknown category "${q.category}"`);
    if (!KINDS.includes(q.kind)) errors.push(`${where}: kind must be one of ${KINDS.join(", ")}`);
    if (typeof q.prompt === "string") {
      const key = q.prompt.trim().toLowerCase();
      if (prompts.has(key)) errors.push(`${where}: duplicate prompt`);
      prompts.add(key);
      if (!/[?.)]$/.test(q.prompt.trim())) errors.push(`${where}: prompt should end with "?" or "."`);
    }
    if (typeof q.answer !== "number" || !Number.isFinite(q.answer) || q.answer <= 0) {
      errors.push(`${where}: answer must be a finite number > 0 (scoring is logarithmic)`);
    }
    if (q.sigma !== undefined && (typeof q.sigma !== "number" || q.sigma < 0.1 || q.sigma > 5)) {
      errors.push(`${where}: sigma must be between 0.1 and 5 orders of magnitude`);
    }
    if (!q.source || typeof q.source.name !== "string" || !q.source.name.trim()) {
      errors.push(`${where}: missing source.name`);
    }
    if (!q.source || typeof q.source.url !== "string" || !/^https:\/\/[^\s]+$/.test(q.source.url)) {
      errors.push(`${where}: source.url must be an https URL`);
    }
    const extra = Object.keys(q).filter((k) => !["id", "category", "kind", "prompt", "unit", "answer", "sigma", "fact", "source"].includes(k));
    if (extra.length) errors.push(`${where}: unknown field(s) ${extra.join(", ")}`);
  });
  return errors;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const path = new URL("../src/data/questions.json", import.meta.url);
  const questions = JSON.parse(readFileSync(path, "utf8"));
  const errors = validateQuestions(questions);
  if (errors.length) {
    console.error(`✗ questions.json has ${errors.length} problem(s):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  const byCat = {};
  for (const q of questions) byCat[q.category] = (byCat[q.category] ?? 0) + 1;
  const byKind = {};
  for (const q of questions) byKind[q.kind] = (byKind[q.kind] ?? 0) + 1;
  console.log(`✓ ${questions.length} questions valid.`);
  console.log("  " + KINDS.map((k) => `${k}: ${byKind[k] ?? 0}`).join(" · "));
  console.log("  " + Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([c, n]) => `${c}: ${n}`).join(" · "));
}
