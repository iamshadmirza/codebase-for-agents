# ADR 0004: Node built-in test runner only

Run tests only via `package.json` `test` with `node:test`. Do not add Vitest or Jest.

**Why:** One runner keeps scripts and engines as environment-as-truth. A second framework invites a drifting “how we test” story.

**Status:** Accepted.

**Grilling:** Q3 → D3 (questioner + answerer agents).
