# Manual end-to-end runbook

What a passing local run looks like.

1. `node --version` shows 22+.
2. `npm test` exits 0.
3. Optional smoke:

```bash
ACCOUNT_API_KEY=dev node --experimental-strip-types -e '
import { createAccount } from "./src/index.ts";
console.log(createAccount({ displayName: "Ada" }));
'
```

Expect an `acct_*` id and display name `Ada`. Missing `ACCOUNT_API_KEY` must throw, not invent an account.
