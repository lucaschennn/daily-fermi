### Project Context

We will build a daily-game app, using a paradigm similar to Wordle or Krillion. The objective of this game is to solve Fermi problems. Users will be asked to estimate quantities for a given scenario, and are scored by their closeness to the real answer.

### Scope

This will be hosted on Vercel as a next.js app. 

### Design

Every day at midnight EST, a fresh game is available for players. All state is determined from the client side. These questions should be automatically determined, with known answers ready. Options for generation should be a) compile a rather long list of questions / known values, and iterate through it or b) run a batch job on GitHub actions and generate questions / known values via Copilot (unsure if this is an option for my free personal account). Scoring is computed by margin of error, given a scaled standard deviation of the known value. You can design a fair scoring system. Scores are stored serverside and are reflected as a distribution at the end of player runs to see score percentile. Scores are saved client side and players can readily see their history. 

#### Requirements

Players will be able to begin today's game if they haven't, based on a persistently stored flag on the client side as there is no login.

Users shall be able to play a fresh game at 12:00 Eastern Standard Time.

A persistent client side record should be stored, which users can see at the end of the game or from a history button.

The game shall consist of three standard questions that all players of the current day will answer. 

The questions for each day must always be available.

The UI should focus primarily on usability. The actions from any possible event on the UI should be apparent and obvious. The user flow is expected and obvious.

The design stands out -- use a readable yet creative font with exciting patterns / clean animations that are easy to render for low-end hardware. Use a complete and contemporary color palette.

### Definition of Done

The game is readily available every day with fresh questions

The game is able to accurately store player results

The game is accurately able to reflect player results

The game is playable end to end

The game passes WCAG 2 standards and matches the required design

The game is readily deployable with steps to do so

The game is setup to work day to day

If question generation is procedural, ensure proper validation for ground truth and list sources

If question generation is static, ensure answers are validated with sources


### Additional Details
