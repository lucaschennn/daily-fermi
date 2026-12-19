# CLAUDELOG

Working log and hand-off notes for future Claude Code sessions. Read this, then `CLAUDE.md` (the spec) and `README.md` (user-facing run/deploy docs).

---

## Status: v1 complete (2026-12-05)

Every "Definition of Done" item in CLAUDE.md is addressed. The one step left is outward-facing and must be done by the owner: **creating the GitHub repo, the Vercel project and the Upstash database** (steps in README → "Deploy to Vercel").

| DoD item | Where / how it's satisfied |
|---|---|
| Fresh questions every day | Deterministic schedule (`src/lib/schedule.ts`): 374 questions. Era 2 (from 2026-12-20) draws two reason/anchor questions and one recall question per day from frozen id lists; era 1 (223 questions, 74-day cycle) is pinned by a snapshot test. Tested for 5 years of dates. |
| Accurately stores player results | `localStorage` history and in-progress state (`src/lib/storage.ts`); server-side distribution in Redis (`src/lib/score-store.ts`) |
| Accurately reflects player results | Results screen (score, per-question breakdown, histogram, percentile), `/history` page (stats, streaks, per-game details) |
| Playable end to end | Played through in a browser (desktop dark, mobile light): intro → 3 questions → reveal → results → history, plus resume-after-reload |
| WCAG 2 / design | AA contrast measured for every text pair (table below); semantic landmarks, labels, live regions, focus management, reduced-motion, forced-colors; see "Accessibility" |
| Readily deployable | README → "Deploy to Vercel" (5 steps). `npm run build` passes. |
| Works day to day | No cron needed: the puzzle is a pure function of the ET date. CI runs on push; a weekly link check runs on GitHub Actions. |
| Static answers validated with sources | Every question has `source.name` and `source.url`; `npm run validate` (blocks the build), `npm run check-sources` (link check), `docs/SOURCES.md` (full list) |

Verification run in this session: `npm run validate` ✓ · `npm run typecheck` ✓ · `npm test` ✓ (55 tests) · `npm run build` ✓ · manual browser playthrough ✓ · API edge cases (closed date, bad JSON, server-side rescoring) ✓.

---

## Decisions made on ambiguities (please review)

1. **"Midnight EST" means America/New_York, so midnight EDT in summer.** People mean "midnight Eastern", and a fixed UTC-5 rollover would land at 1 am local time for half the year. Changing it is one constant: `GAME_TIME_ZONE` in `src/lib/date.ts` (use `"Etc/GMT+5"` for fixed EST).
2. **Questions come from a static curated bank (option a), not Copilot generation (option b).** GitHub Copilot has no supported API for unattended generation in Actions on a free personal account, and LLM-generated "ground truth" would still need human source verification, which the DoD requires anyway. The bank is 223 questions (74 unique days). After a cycle, the questions repeat in **new trios** (a different shuffle per cycle). To extend fresh content, add questions and a new era (README → "Adding questions").
3. **The answers ship in the client bundle.** "All state is determined from the client side" means a determined player could read the answers in DevTools, as with Wordle. Hiding them would need a server round-trip before each reveal, which conflicts with "questions must always be available". The server recomputes scores from guesses, so a forged *total* can't be submitted, though forged *guesses* can.
4. **Scoring:** Gaussian on log10 error, `100·exp(−½(err/σ)²)`, with a per-question σ (default 0.4 orders of magnitude). Results at the default: 1.5× off → 91, 2× → 75, 3× → 49, 5× → 22, 10× → 4. Well-known facts use σ 0.2–0.3 (stricter). Astronomical or combinatorial numbers use σ up to 4 (Shannon number). This is how I read "margin of error given a scaled standard deviation".
5. **Percentile** = share of *other* players you beat, with ties counted as half. It's "you're the first" when you're the only player. The histogram uses 10 buckets of 30 points.
6. **Anti-abuse is light.** One submission per random client UUID per day (Redis `SET NX`). Someone scripting fresh UUIDs could still pad the distribution. Vercel Firewall rate limiting or a signed token is the next step if that ever matters.
7. **Score storage:** Upstash Redis over plain `fetch` to its REST API (no SDK dependency). Vercel KV has been retired and moved to Upstash in the Marketplace. Without credentials, an in-memory fallback runs and the UI labels itself "Development mode".
8. **Only today's and yesterday's puzzles accept scores.** Yesterday is allowed for people who started before midnight. Past days are not replayable; an archive mode could be added later.
9. **Sources:** I wrote the answers from knowledge, then verified them mechanically (every URL resolves, or is a known bot-blocking site that returns 403) and spot-checked the 12 shakiest claims against reference pages. That check corrected one value: Interstate length 48,756 → 48,890 mi. Where a primary page's URL had moved, the source is Wikipedia, which cites the primary source. **About 40 sources (Britannica, PNAS, toureiffel.paris…) block automated checks and should get one manual click-through**, listed by `npm run check-sources`. Questions dropped as weakly sourced: LEGO output, taste-bud count, Tour de France calories, transcontinental railroad length, blue-whale heart, sloth daily distance.
10. **Fonts:** *Bricolage Grotesque* (display, characterful) and *Atkinson Hyperlegible* (body, designed for low-vision readability), self-hosted by `next/font`. Visual concept: "graph paper & ink" (a warm paper grid, neo-brutalist cards with hard shadows, an electric violet primary, coral/mint/sun accents) and a scrolling 10ⁿ ticker. All animation is transform/opacity only and is disabled under `prefers-reduced-motion`.
11. **Light/dark mode follows the OS** (`prefers-color-scheme`). There is no manual toggle.

---

## Architecture / file map

```
src/
  app/
    layout.tsx            fonts, metadata, skip link, header, footer
    page.tsx              → <Game/>
    history/page.tsx      → <HistoryView/>
    api/scores/route.ts   GET distribution / POST guesses (server re-scores)
    globals.css           all styles + design tokens (light & dark)
  components/
    Game.tsx              client state machine: loading → intro → question ⇄ reveal → results
    QuestionForm.tsx      estimate input (shorthand parser + multiplier select + ×10ⁿ mode)
    Reveal.tsx            answer count-up, points stamp, LogRuler (orders-of-magnitude ruler)
    Results.tsx           total, histogram/percentile, share, countdown to next puzzle
    HistoryView.tsx       stats, recent-scores chart, per-game details, clear history
    SiteHeader.tsx, HowToPlay.tsx (native <dialog>), Progress.tsx, hooks.ts
  lib/
    date.ts               ET date keys, DST-safe startOfGameDay / nextResetAt
    schedule.ts           LAUNCH_DATE, ERAS, deterministic shuffle → getPuzzle(date)
    scoring.ts            scoreGuess, missFactor, verdict, rankTitle
    format.ts             parseEstimate, formatFriendly/Full/Scientific, decade labels
    distribution.ts       summarize(counts, myScore) → buckets, percentile
    storage.ts            localStorage (namespace "daily-fermi:v1:*"), computeStats
    score-store.ts        server-only: Upstash REST store | in-memory fallback
    questions.ts          typed access to src/data/questions.json
  data/questions.json     THE BANK (id, category, prompt, unit, answer, sigma?, fact, source)
scripts/                  validate-questions.mjs · check-sources.mjs · generate-sources-doc.mjs
tests/                    vitest suites
docs/SOURCES.md           generated: every question/answer/source (spoilers)
.github/workflows/        ci.yml (validate/typecheck/test/build), sources.yml (weekly link check)
```

Invariants to preserve:
- **Never change or reorder existing `ERAS`**, and never change a question's `id` or delete one that's inside an era's `bankSize` range. Doing either rewrites past puzzles. Append questions, then add a future-dated era. (Removing a question inside the range shifts indices. If one must go, replace its content in place and **keep the same category**, because the category-mixing pass in `cycleOrder` depends on categories.)
- `answer` must be > 0 (log scoring). The validator enforces this.
- Redis keys: `fermi:dist:{date}` (hash score→count, TTL 400 d), `fermi:seen:{date}:{clientId}` (TTL 3 d).
- `LAUNCH_DATE = 2026-12-05` is puzzle #1.

---

## Accessibility notes

Measured contrast (WCAG AA needs ≥ 4.5:1 for text):

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 15.8 | 16.8 |
| ink-soft (secondary text) on bg / surface | 8.4 / 9.0 | 9.5 / 8.6 |
| on-primary on primary (buttons) | 7.2 | 7.5 |
| primary as text/links on surface | 7.2 | 7.0 |
| coral-ink (errors) on surface | 6.0 | 7.5 |
| ink on score-tone chips | ≥ 12.3 | ≥ 8.3 |

Other measures: one `h1` per view; landmarks; skip link; every input labeled with `aria-describedby` for hints, preview and errors; live regions for the estimate preview, rank headline and toasts; focus moves to the input (question), answer heading (reveal) and score heading (results); charts have `role="img"` with a text summary plus an sr-only data table; the log ruler has a full text description; touch targets ≥ 44px; `forced-colors` keeps markers visible; no horizontal scroll at 375px (verified). axe-core was **not** run: injecting a CDN script into the page was blocked by the session's permission policy. Running axe or Lighthouse on the deployed site is a worthwhile follow-up.

---

## Gotchas

- **Windows path casing:** run npm/vitest from `C:\Users\lucas\Documents\code\daily_fermi` (capital D). The lowercase `documents` path that VS Code sometimes uses makes Vitest load twice → every suite fails with `reading 'config'`.
- On Windows, stopping a backgrounded `next start` from Claude can leave the node child holding the port. Kill it by PID (`Get-NetTCPConnection -LocalPort <port>`).
- `npm run build` runs `prebuild` → the validator. A malformed bank fails the deploy on purpose.
- TypeScript is 7.x (Go-based `tsc`), Next 16.5 (Turbopack builds), React 19.3, Vitest 5.

---

## Ideas / backlog (not required by the spec)

- Archive mode to play past puzzles (unscored).
- More questions (each +3 adds a day per cycle); keep categories balanced. Science and Math are thinnest.
- Manual theme toggle; a share image (OG card) with the emoji grid.
- Stronger anti-spam on `/api/scores` (rate limit via Vercel Firewall).
- Optional "hint" per question showing a Fermi decomposition after the reveal.

---

## Session log

### 2026-12-05: initial build (one shot)
- Scaffolded Next 16 by hand (no create-next-app) with minimal dependencies: next, react, react-dom, server-only; dev: typescript, vitest, @types/*.
- Wrote the 229-question bank. Pruned 5 weakly sourced and 1 unsourceable question (223 left). Link-checked all sources: 30 broken deep links replaced with working primary pages or Wikipedia. Fact-checked 12 risky claims via reference pages (1 corrected).
- Implemented the date, schedule, scoring, format, distribution, storage and score-store libs, plus the API route and UI components.
- 55 unit tests, typecheck and production build all pass. Browser playthrough on desktop/dark and 375px/light found and fixed: header wrapping on mobile, brand mark wrapping, list margins overriding the stack spacing.

### 2026-12-16: copy pass and question bank expansion
- Rewrote UI copy in plainer language; removed rank titles and button emoji; corrected the privacy wording (guesses are sent for the daily chart).
- Added 106 questions (329 total), weighted toward the thinner categories. New era starts 2027-02-17, the first day after era 1's first full cycle, so no existing day changes.
- Fact-checked about 25 of the less certain new figures with web search (Wikipedia/NASA/EPA were unreachable from the session sandbox): dropped Roman road length (estimates disputed) and corrected the Unicode, inner-core, shower and Everest-boiling facts. `npm run check-sources` could not run there either; run it locally.

### 2026-12-19: question quality pass
- Owner noticed most questions were trivia. Audited the bank: each question now has `kind` (reason / anchor / recall); 59% were recall. Full list in `docs/QUESTION-AUDIT.md`.
- Added 45 reason/anchor questions with figures checked by web search against primary sources (BLS, CDC, NCES, FAA, EIA, USDA, USPS, FHWA, company fact pages). Wikipedia/NASA/EPA pages can't be fetched from the sandbox, so links still need `npm run check-sources`.
- Schedule: era 2 is now a pool era (`src/data/rotation-2026-12-20.json`) picking by id, so the bank order no longer matters. Every day has 2 fermi + 1 recall; recall picks avoid the day's categories. Era 1 is pinned by `tests/fixtures/era1-puzzles.json`.
- Owner asked for the new rotation to start 2026-12-20 (puzzle #16), not 2027-02-17. Era 1 now covers only #1–#15, pinned by the snapshot fixture; some of those 45 questions may come back early in era 2, which the owner accepted.
