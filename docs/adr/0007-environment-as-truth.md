# ADR 0007: Environment-as-truth

Treat `package.json` scripts, engines, and layout as the executable truth. Markdown only points at them; do not duplicate full command recipes that can drift.

**Why:** Agents inventing commands from prose create stale alternate truths. Pointers beat sync theater until you need codegen.

**Status:** Accepted.

**Grilling:** Q6 → D6 (questioner + answerer agents).
