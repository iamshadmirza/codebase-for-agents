# ADR 0001: Public entry only

Outsiders import only `src/index.ts`. Subfolders under `src/accounts/` are private.

**Why:** Deep imports teach agents that every file is a public API. One entry keeps the seam small and matches the bounding primitive in the companion article.

**Status:** Accepted.
