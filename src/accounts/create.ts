import { AccountError } from "./errors.ts";
import { maxDisplayNameLength, requireCreateAllowed } from "./limits.ts";
import { putAccount } from "./store.ts";

export type CreateAccountInput = {
  displayName: string;
  apiKey?: string;
};

export type Account = {
  id: string;
  displayName: string;
};

let nextId = 1;

/**
 * Creates an account at the package seam.
 * Why here: registration for “create” stays in this module; gates live in limits.ts.
 */
export function createAccount(input: CreateAccountInput): Account {
  requireCreateAllowed(input.apiKey ?? process.env.ACCOUNT_API_KEY);

  const name = input.displayName.trim();
  if (name.length === 0) {
    throw new AccountError("invalid_name", "displayName must not be empty");
  }
  if (name.length > maxDisplayNameLength()) {
    throw new AccountError(
      "invalid_name",
      `displayName must be at most ${maxDisplayNameLength()} characters`,
    );
  }

  const id = `acct_${nextId++}`;
  const account = { id, displayName: name };
  putAccount(account);
  return account;
}
