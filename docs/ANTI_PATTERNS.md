# Anti-patterns (target behavior)

Phrase what good looks like. Do not leave the bad pattern as the only named thing.

| Signal | Target behavior |
| --- | --- |
| Stale comments that narrate the next five lines | Comments carry placement and intent only |
| Dead code that still looks like the pattern to copy | Delete or clearly quarantine |
| Same gate in three modules | One shared module (`limits.ts`); callers import it |
| Tests that mock internal collaborators | Test at the public seam |
| Folder that advertises abandoned layout | Remove or relabel; keep CONTEXT honest |
| Behavior off the labeled box | Name the real layer in CONTEXT / glossary |

**Multiple truths:** if the architecture picture shows one check in many places, extract before the next agent patches each copy.
