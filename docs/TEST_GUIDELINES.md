# Test guidelines

## What to cover

* Create succeeds with a valid name and API key (env or input).
* Empty or too-long `displayName` raises `AccountError` with code `invalid_name`.
* Missing API key fails closed (throws; does not invent a guest account).

## How to cover

* Call the **public entry** (`createAccount` from `src/index.ts` or the same export path tests use).
* Expected values come from the documented contract (`docs/GLOSSARY.md`, `limits.ts`), not by re-reading private implementation into the assert.
* Mock only at system boundaries (env). Do not mock `limits.ts` from create tests.

## What not to test

* Private helper call graphs inside `accounts/`.
* Snapshotting today’s private shape so the next agent treats it as the contract.
