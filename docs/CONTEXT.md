# Context

High-level shape of this package for humans and coding agents.

```mermaid
flowchart LR
  Caller --> Entry["src/index.ts"]
  Entry --> Create["accounts/create.ts"]
  Create --> Limits["accounts/limits.ts"]
  Create --> Errors["accounts/errors.ts"]
```

## Where to edit

| Concern | Open this file | What lives there |
| --- | --- | --- |
| Public exports / package surface | `src/index.ts` | Re-exports only |
| Create-account flow | `src/accounts/create.ts` | Validation + construction |
| Create allowed / name length gates | `src/accounts/limits.ts` | Shared checks (one truth) |
| Boundary error type | `src/accounts/errors.ts` | `AccountError` |
| Seam tests for create | `tests/create.test.ts` | Public-entry tests |

## Bounds

* Import only from the package root (`src/index.ts`).
* Do not edit `src/_generated/`.
* New create-time gates go in `limits.ts`, not copied into `create.ts` or a sibling module.
