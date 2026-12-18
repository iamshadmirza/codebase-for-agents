# Review guidelines

When reviewing a change in this package, answer two questions separately. Do not let a pass on one hide a fail on the other.

1. **Standards** — does the diff follow this package's docs?
2. **Spec** — does the diff do what the ticket / prompt asked for (and only that)?

Report findings under those two headings. Close with a count per axis and the worst issue in each (if any).

## Standards

Load [AGENTS.md](../AGENTS.md), [CONTEXT.md](CONTEXT.md), [TEST_GUIDELINES.md](TEST_GUIDELINES.md), [GLOSSARY.md](../GLOSSARY.md), and [ANTI_PATTERNS.md](ANTI_PATTERNS.md). Cite the file when something breaks.

Checklist (hard when broken):

* [ ] Edit landed in the file `CONTEXT.md` names for that concern.
* [ ] No new copy of a Create or Transfer gate; named checks stay in `limits.ts`.
* [ ] Outsiders still import only from `src/index.ts`.
* [ ] `src/_generated/` untouched.
* [ ] Tests follow `TEST_GUIDELINES.md` (public seam, fail closed, no fantasy mocks).
* [ ] Docs updated in the same change when a flow or term moved.

Smells (judgement calls; repo docs win; skip what tooling enforces):

* Mysterious Name — unclear what it does or holds
* Duplicated Code — same logic in more than one place (esp. gates)
* Feature Envy — reaches into another module's data more than its own
* Data Clumps — same few fields always travel together
* Primitive Obsession — bare string/number for a glossary idea
* Repeated Switches — same cascade on one kind of value in several places
* Shotgun Surgery — one change forced edits across many files
* Divergent Change — one module edited for unrelated reasons
* Speculative Generality — hooks/layers the ask never needed
* Message Chains — long `a.b().c()` the caller shouldn't know
* Middle Man — mostly just forwards
* Refused Bequest — subtype ignores most of what it inherits

## Spec

Recover the ask in order: ticket keys in commits/PR → path the requester named → matching file under `docs/` / `specs/` / `.scratch/` → ask them. If none, report `no spec available` and skip.

Before judging the diff, list required behaviours, inputs, outputs, and failure cases from that ask.

Hunt for (quote the ask for each finding):

* [ ] Missing or partial behaviour / edge / error path.
* [ ] Scope creep (unasked behaviour or surface).
* [ ] Wrong shape (looks done, mismatches the ask).
* [ ] Invented requirements the ask never stated (not a Spec fail; may still be a Standards smell).
