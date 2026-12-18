# codebase-for-agents

Live reference package for [Optimizing a Codebase for Agents](https://iamshadmirza.com/posts/optimizing-codebase-for-agents).

This tree is the shape the article describes: agent-facing artifacts in the repo, a thin public entry, one place for shared checks, and tests at seams. Hand the article **and** this repo to a coding agent when you want it to restructure another codebase the same way.

## Quick start

```bash
node --version   # needs >= 22
npm test
```

Scripts and layout in `package.json` are the source of truth. Do not invent commands from memory.

## Start here (agents)

1. [AGENTS.md](AGENTS.md)
2. [TOUR.md](TOUR.md)
3. [docs/CONTEXT.md](docs/CONTEXT.md)

## Layout

| Path | Role |
| --- | --- |
| `AGENTS.md` | Entry point + maintenance rule |
| `GLOSSARY.md` | Domain language |
| `docs/` | Context map, tests, review, anti-patterns, runbook, [ADRs](docs/adr/README.md) |
| `src/index.ts` | Public package entry (outsiders import here only) |
| `src/accounts/` | Private domain modules |
| `src/_generated/` | Do not touch |
| `tests/` | Seam tests matching `docs/TEST_GUIDELINES.md` |
