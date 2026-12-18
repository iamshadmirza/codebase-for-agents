# Agent entry

Read before editing this package.

1. Read [docs/CONTEXT.md](docs/CONTEXT.md) (flows + where to edit).
2. Read [docs/TEST_GUIDELINES.md](docs/TEST_GUIDELINES.md) before adding or changing tests.
3. Skim [docs/GLOSSARY.md](docs/GLOSSARY.md) for domain words.
4. For why-records, see [docs/adr/](docs/adr/README.md).
5. Outsiders import only from the package root (`src/index.ts`). Do not deep-import `src/accounts/` or other subfolders.
6. Do not edit `src/_generated/`.
7. When you change code covered by these docs, update the matching doc in the **same change**. If a term or flow is removed, remove it from the docs too.

Article this repo demonstrates: https://iamshadmirza.com/posts/optimizing-codebase-for-agents
