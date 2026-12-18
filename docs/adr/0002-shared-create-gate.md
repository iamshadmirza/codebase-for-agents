# ADR 0002: Shared create-gate module

Keep `requireCreateAllowed` in `src/accounts/limits.ts` as the single create-allowed check. Callers import it and never paste the gate.

**Why:** Duplicated inline checks create multiple truths agents will patch separately (whack-a-mole / multiple-truths failure modes).

**Status:** Accepted.

**Grilling:** Q1 → D1 (questioner + answerer agents).
