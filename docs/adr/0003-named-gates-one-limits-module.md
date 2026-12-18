# Named gates in one limits module

Create gate and Transfer gate both live in the same `limits` module as separately named functions. Callers import the gate they need. Do not split a second limits file per use case, and do not reuse Create gate for transfer auth.

**Why:** One module keeps a single place agents open for allow-checks; named gates stop the surprising “create auth equals transfer auth” assumption without reintroducing multiple truths across files.

**Status:** Accepted.

**From:** Demo grill-with-docs on an invented Account Transfer API (fake product-owner answers).
