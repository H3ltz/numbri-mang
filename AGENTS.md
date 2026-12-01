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

## Issues and acceptance criteria

- Track each requested feature or bug fix in a GitHub issue before implementation. The issue must describe the user need, scope, and expected outcome.
- Write acceptance criteria as a short, numbered list of observable, testable outcomes. Cover the normal flow and relevant invalid or boundary inputs.
- Before creating an issue, search the repository's existing issues for the same or a closely related request. Add details to an existing issue when appropriate instead of creating a duplicate.

## Connextra wording

- Write feature issue titles as a Connextra user story: `As a <role>, I want <capability>, so that <benefit>.` Keep the title concise and specific.
- Phrase user-facing error messages in Estonian using the same user-need structure: identify who is affected, what action failed and why, then give a useful next step or outcome. Keep the actual message brief and actionable.

## Branch and delivery workflow

- Implement each issue on its own branch, created from the latest `main`. Do not make issue changes directly on `main`.
- Complete and review the implementation against the issue's acceptance criteria before requesting user confirmation. Present the concrete changes and verification results; do not ask for approval before this reviewable result exists.
- After the user confirms, merge the issue's changes into `main` as one commit, push `main` to `origin`, close the corresponding issue, and delete the issue branch. Keep unrelated user changes out of the commit.
