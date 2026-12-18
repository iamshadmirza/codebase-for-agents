# Glossary

| Term | Meaning | Avoid |
| --- | --- | --- |
| Account | A created principal with `id` and `displayName` | User, customer (unless you mean something else) |
| Create gate | Shared check that creation is allowed (`requireCreateAllowed`) | Pasting the API-key check inline in each caller |
| Package entry | `src/index.ts` — the only public import path | Deep imports into `src/accounts/` |
| Seam test | Test that calls the public entry and asserts boundary behavior | Tests that mock private helpers inside `accounts/` |
