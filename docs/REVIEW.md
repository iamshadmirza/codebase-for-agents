# Review guidelines

When reviewing a change in this package, answer two questions separately. Do not let a pass on one hide a fail on the other.

1. **Standards** — does the diff follow this package's docs?
2. **Spec** — does the diff do what the ticket / prompt asked for (and only that)?

Report findings under those two headings. Close with a count per axis and the worst issue in each (if any).

## Standards

Load [AGENTS.md](../AGENTS.md), [CONTEXT.md](CONTEXT.md), [TEST_GUIDELINES.md](TEST_GUIDELINES.md), [GLOSSARY.md](../GLOSSARY.md), and [ANTI_PATTERNS.md](ANTI_PATTERNS.md). Cite the file when something breaks.

Checklist:

* [ ] Edit landed in the file `CONTEXT.md` names for that concern.
* [ ] No new copy of a Create or Transfer gate; named checks stay in `limits.ts`.
* [ ] Outsiders still import only from `src/index.ts`.
* [ ] `src/_generated/` untouched.
* [ ] Tests follow `TEST_GUIDELINES.md` (public seam, fail closed, no fantasy mocks).
* [ ] Docs updated in the same change when a flow or term moved.

Also flag: duplicated gates, mysterious names, abstractions the spec did not ask for, and one module edited for unrelated reasons. Repo docs win over taste.

## Spec

Find the originating ask (ticket, prompt, or a file under `docs/` / `specs/`). If there is none, say `no spec available` and skip this axis.

Check:

* [ ] Every required behaviour is present (quote the ask for gaps).
* [ ] No behaviour that was not asked for (scope creep).
* [ ] Implemented pieces match the ask (looks done but wrong still fails).
