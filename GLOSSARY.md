# Accounts

Tiny teaching context for an agent-ready package: create and transfer an **Account** behind named allow-checks.

## Language

**Account**:
A principal with an id and a display name, created through the package entry.
_Avoid_: User, customer

**Destination Account**:
The **Account** that receives a **Transfer**.
_Avoid_: New owner, target user

**Create gate**:
The named allow-check that must pass before an **Account** is created.
_Avoid_: Inline auth check, pasted key check

**Transfer**:
Moving association from a source **Account** toward a **Destination Account**, keyed by a client request key for idempotency.
_Avoid_: Move ownership (unless you literally mean legal ownership)

**Transfer gate**:
The named allow-check that must pass before a **Transfer** runs.
_Avoid_: Reusing **Create gate** for transfer auth
