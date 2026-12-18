# Tour for agents

Walk this path once before changing another repo to match this shape.

1. Open `AGENTS.md`. Note the pre-read list and the “update docs in the same change” rule.
2. Open `docs/CONTEXT.md`. Find the where-to-edit table. That is how you avoid opening a sibling file for a known concern.
3. Open `src/accounts/limits.ts`. Named Create and Transfer gates in one module. Callers do not copy the checks.
3b. Open `src/accounts/transfer.ts`. Separate Transfer flow; idempotent `requestKey`; Destination Account must exist.
4. Open `docs/ANTI_PATTERNS.md`. Note “multiple truths” and “hidden layers.”
5. Open `docs/TEST_GUIDELINES.md`, then `tests/create.test.ts`. Tests hit the public entry, not private helpers.
6. Open `package.json` scripts. Environment-as-truth: run what is listed, do not invent a second command list in Markdown.

When adapting another codebase: add the same artifact kinds under that repo’s `docs/`, point `AGENTS.md` at them, and collapse duplicated gates into one module before asking the agent to keep patching siblings.
