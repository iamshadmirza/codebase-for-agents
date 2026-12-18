# Shared create-gate module

“Is creation allowed” lives in one module (`limits`). Callers import that check; they never paste it.

**Why:** Copying the gate into every create path creates multiple truths. Agents then patch one copy and miss the others.

**Status:** Accepted.
