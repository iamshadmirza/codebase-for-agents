# Agent entry

Read before editing this package.

1. Read [docs/CONTEXT.md](docs/CONTEXT.md) (flows + where to edit).
2. Read [docs/TEST_GUIDELINES.md](docs/TEST_GUIDELINES.md) before adding or changing tests.
3. Skim [GLOSSARY.md](GLOSSARY.md) for domain words.
4. Before reviewing a diff, read [docs/REVIEW.md](docs/REVIEW.md).
5. For why-records, see [docs/adr/](docs/adr/README.md).
6. Outsiders import only from the package root (`src/index.ts`). Do not deep-import `src/accounts/` or other subfolders.
7. Do not edit `src/_generated/`.
8. When you change code covered by these docs, update the matching doc in the **same change**. If a term or flow is removed, remove it from the docs too.

Companion article: [Optimizing a Codebase for Agents](https://iamshadmirza.com/posts/optimizing-codebase-for-agents)
