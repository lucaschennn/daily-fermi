#!/usr/bin/env node
/**
 * Checks that every source URL in the question bank still resolves.
 *
 *   node scripts/check-sources.mjs            # report
 *   node scripts/check-sources.mjs --strict   # exit 1 on any hard failure (404/410/DNS)
 *
 * 401/403/429 and similar are reported as "blocked": the site exists but
 * refuses automated requests. Those need a manual click, not a fix.
 */
import { readFileSync } from "node:fs";

const strict = process.argv.includes("--strict");
const questions = JSON.parse(readFileSync(new URL("../src/data/questions.json", import.meta.url), "utf8"));
const urls = new Map();
for (const q of questions) {
  const list = urls.get(q.source.url) ?? [];
  list.push(q.id);
  urls.set(q.source.url, list);
}

const UA = "Mozilla/5.0 (compatible; DailyFermiSourceCheck/1.0)";

async function check(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        headers: { "User-Agent": UA, Accept: "text/html,application/pdf,*/*" },
        signal: AbortSignal.timeout(20_000),
      });
      if (res.ok) return { status: res.status, kind: "ok" };
      if (method === "HEAD") continue; // many servers mishandle HEAD; retry with GET
      if ([404, 410].includes(res.status)) return { status: res.status, kind: "broken" };
      return { status: res.status, kind: "blocked" };
    } catch (err) {
      if (method === "HEAD") continue;
      return { status: err?.cause?.code ?? err?.name ?? "error", kind: "error" };
    }
  }
}

const entries = [...urls.entries()];
const results = [];
let next = 0;
async function worker() {
  while (next < entries.length) {
    const [url, ids] = entries[next++];
    results.push({ url, ids, ...(await check(url)) });
  }
}
await Promise.all(Array.from({ length: 8 }, worker));

const order = { broken: 0, error: 1, blocked: 2, ok: 3 };
results.sort((a, b) => order[a.kind] - order[b.kind] || a.url.localeCompare(b.url));
for (const r of results) {
  if (r.kind === "ok") continue;
  console.log(`${r.kind.toUpperCase().padEnd(8)} ${String(r.status).padEnd(12)} ${r.url}  [${r.ids.join(", ")}]`);
}
const count = (k) => results.filter((r) => r.kind === k).length;
console.log(`\n${results.length} unique URLs: ${count("ok")} ok, ${count("blocked")} blocked (manual check), ${count("broken")} broken, ${count("error")} unreachable.`);
if (strict && count("broken") + count("error") > 0) process.exit(1);
