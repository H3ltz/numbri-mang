# AGENTS.md

## Project overview

This is a small command-line number guessing game written in TypeScript and run with Bun. The game prompts for a player name, lets the player guess a number from 1 to 10, calculates a score, and displays a leaderboard.

## Project layout

- `index.ts` — game flow, terminal prompts, scoring, and leaderboard persistence.
- `score.json` — saved leaderboard data. Treat existing entries as user data; do not reset or rewrite it unless the task requires it.
## Development

- Runtime: Bun.
- Start the game from the repository root with `bun run index.ts`.
- Keep user-facing prompts and game messages in Estonian, matching the existing interface.
- Preserve the current JSON leaderboard format: an array of objects with `name` (string) and `score` (number).

## Change guidance

- Keep game logic and terminal interaction in `index.ts` unless the task calls for a structural refactor.
- Avoid changing score persistence behavior or existing leaderboard records as a side effect of unrelated work.
- There is no test suite or lint script currently defined. Do not claim tests were run unless an appropriate command is added or discovered and executed.
