# ADR 0003: Fail-closed API key

Missing or empty API key throws. Never invent a guest or default account.

**Why:** Fail-open guest paths hide auth failures and teach agents that missing evidence is inventable. Runbook and tests assume fail-closed.

**Status:** Accepted.

**Grilling:** Q2 → D2 (questioner + answerer agents).
