import { AccountError } from "./errors.ts";
import { requireTransferAllowed } from "./limits.ts";
import { getAccount } from "./store.ts";

export type TransferAccountInput = {
  sourceAccountId: string;
  destinationAccountId: string;
  requestKey: string;
  apiKey?: string;
};

export type TransferResult = {
  requestKey: string;
  sourceAccountId: string;
  destinationAccountId: string;
};

export type AuditEvent = {
  type: "account_transferred";
  requestKey: string;
  sourceAccountId: string;
  destinationAccountId: string;
};

const idempotency = new Map<string, TransferResult>();
const audit: AuditEvent[] = [];

/**
 * Transfers an Account toward a Destination Account.
 * Idempotent on requestKey; Destination Account must already exist.
 */
export function transferAccount(input: TransferAccountInput): TransferResult {
  requireTransferAllowed(input.apiKey ?? process.env.ACCOUNT_API_KEY);

  const key = input.requestKey.trim();
  if (key.length === 0) {
    throw new AccountError("invalid_request_key", "requestKey must not be empty");
  }

  const prior = idempotency.get(key);
  if (prior) {
    const same =
      prior.sourceAccountId === input.sourceAccountId &&
      prior.destinationAccountId === input.destinationAccountId;
    if (!same) {
      throw new AccountError(
        "idempotency_conflict",
        "requestKey was reused with a different payload",
      );
    }
    return prior;
  }

  if (!getAccount(input.sourceAccountId)) {
    throw new AccountError("unknown_source", "source Account does not exist");
  }
  if (!getAccount(input.destinationAccountId)) {
    throw new AccountError(
      "unknown_destination",
      "Destination Account does not exist",
    );
  }

  const result: TransferResult = {
    requestKey: key,
    sourceAccountId: input.sourceAccountId,
    destinationAccountId: input.destinationAccountId,
  };
  idempotency.set(key, result);
  audit.push({
    type: "account_transferred",
    requestKey: key,
    sourceAccountId: input.sourceAccountId,
    destinationAccountId: input.destinationAccountId,
  });
  return result;
}

export function listTransferAudit(): readonly AuditEvent[] {
  return audit;
}

/** Test helper. */
export function resetTransferForTests(): void {
  idempotency.clear();
  audit.length = 0;
}
