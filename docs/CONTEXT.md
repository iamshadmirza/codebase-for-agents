# Context

High-level shape of this package for humans and coding agents.

```mermaid
flowchart LR
  Caller --> Entry["src/index.ts"]
  Entry --> Create["accounts/create.ts"]
  Entry --> Transfer["accounts/transfer.ts"]
  Create --> Limits["accounts/limits.ts"]
  Transfer --> Limits
  Create --> Store["accounts/store.ts"]
  Transfer --> Store
```

## Where to edit

| Concern | Open this file | What lives there |
| --- | --- | --- |
| Public exports / package surface | `src/index.ts` | Re-exports only |
| Create-account flow | `src/accounts/create.ts` | Validation + construction |
| Transfer flow | `src/accounts/transfer.ts` | Idempotent transfer + toy audit |
| Create / Transfer gates | `src/accounts/limits.ts` | Named shared checks (one module) |
| Account registry | `src/accounts/store.ts` | Process-local Account map |
| Boundary error type | `src/accounts/errors.ts` | `AccountError` |
| Seam tests for create | `tests/create.test.ts` | Public-entry tests |
| Seam tests for transfer | `tests/transfer.test.ts` | Public-entry tests |

## Bounds

* Import only from the package root (`src/index.ts`).
* Do not edit `src/_generated/`.
* New allow-checks for create/transfer go in `limits.ts` as named functions, not copied into flow modules.
