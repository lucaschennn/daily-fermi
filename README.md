# Daily Fermi

A daily estimation game in the spirit of Wordle. Every day at **midnight Eastern Time** there are three new Fermi questions ("How many Earths fit inside the Sun?"), the same for every player. Answers are scored on a logarithmic scale, so what counts is how many *times* off you are.

- **No login.** Progress and history live in `localStorage`.
- **Global ranking.** After finishing, each player sees a histogram of everyone's score for the day and their percentile.
- **Every answer is sourced.** 374 curated questions, each with a citation shown after the reveal (full list: [docs/SOURCES.md](docs/SOURCES.md), which contains spoilers).

Stack: Next.js 16 (App Router) · React 19 · TypeScript · plain CSS · Upstash Redis (REST) for the score distribution · Vitest.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Without Redis credentials, the scores API falls back to an in-memory store, and the results page shows "Development mode". That is enough for local play.

Other scripts:

| Command | What it does |
|---|---|
| `npm test` | Unit tests (scoring, parsing, ET day boundaries, schedule, stats) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run validate` | Validates `src/data/questions.json` (also runs automatically before every build) |
| `npm run check-sources` | Checks that every source URL still resolves |
| `npm run sources-doc` | Regenerates `docs/SOURCES.md` |
| `npm run build && npm start` | Production build |

> **Windows note:** run commands from the correctly-cased path (`C:\Users\…\Documents\…`). If the casing is wrong (e.g. `documents`), Vitest loads twice and every suite fails with `Cannot read properties of undefined (reading 'config')`.

## Deploy to Vercel

1. **Push to GitHub.**
   ```bash
   git init && git add -A && git commit -m "Daily Fermi"
   gh repo create daily-fermi --private --source . --push   # or create the repo on github.com and push
   ```
2. **Import the repo** at <https://vercel.com/new>. The defaults are correct (framework: Next.js, build: `npm run build`), so there are no settings to change.
3. **Add the score database.** In the Vercel project, open **Storage → Create / Marketplace → Upstash → Redis** (free plan) and connect it to the project for all environments. This injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`. `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` also work if you create the database on upstash.com yourself and add them under **Settings → Environment Variables**.
4. **Redeploy** (Deployments → ⋯ → Redeploy) so the new environment variables are picked up.
5. Open the site, finish a game, and confirm the "Development mode" note is **gone** from the results page. That means scores are persisting.

Nothing needs to run daily. The puzzle for any date is a pure function of the date, computed in the browser, so a new puzzle appears at midnight ET on its own. Redis keeps each day's distribution for about 13 months.

## How it works

- **Daily rollover:** `src/lib/date.ts` derives the game date in `America/New_York` (DST-aware) from the player's clock.
- **Question schedule:** `src/lib/schedule.ts` shuffles the bank deterministically, per cycle, with a seeded PRNG. From 2026-12-20 each day has two questions you can reason toward and one trivia question; the 179 reasoning questions cycle every 89 days, the 195 trivia questions every 195 days. Puzzles #1–#15 came from an earlier schedule that shuffled the first 223 questions. Each day mixes categories, and each cycle uses a new shuffle, so the trios differ.
- **Scoring:** `points = round(100 · exp(−½ · (log10(guess/answer) / σ)²))`, where σ is a per-question tolerance in orders of magnitude (default 0.4). Each question is worth up to 100 points, so a day is worth up to 300.
- **Global stats:** `POST /api/scores` takes the three guesses and **recomputes the score on the server**. It counts one submission per anonymous browser ID per day, via an atomic Lua script in Redis. `GET /api/scores?date=` returns the distribution.

## Adding questions

1. Append entries to `src/data/questions.json` (see the existing format; every entry needs a `source` and a `kind`):
   - `reason`: you can work it out from everyday knowledge (people × rate × time).
   - `anchor`: one widely known fact, then reasoning.
   - `recall`: you know the specific fact or you guess.
2. `npm run validate && npm run check-sources && npm run sources-doc`
3. Copy the newest `src/data/rotation-*.json` to a new file named for a **future** start date, add the new ids to `fermi` (reason/anchor) or `recall`, and add an era for it in `src/lib/schedule.ts` with a new `seed`. Never edit past eras or their rotation files. That keeps every past day's puzzle, and its score distribution, stable (a test checks this).

Each day of a rotation has two `fermi` questions and one `recall` question. `docs/QUESTION-AUDIT.md` lists every question by kind.
