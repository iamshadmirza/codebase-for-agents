/**
 * Public package entry. Outsiders import from here only.
 * Placement: keep the surface small; domain lives under src/accounts/.
 */
export { createAccount, type CreateAccountInput, type Account } from "./accounts/create.ts";
export {
  transferAccount,
  listTransferAudit,
  type TransferAccountInput,
  type TransferResult,
  type AuditEvent,
} from "./accounts/transfer.ts";
export { AccountError } from "./accounts/errors.ts";
