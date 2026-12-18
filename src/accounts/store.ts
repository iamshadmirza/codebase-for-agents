import type { Account } from "./create.ts";

/** Process-local Account registry for the toy. */
const accounts = new Map<string, Account>();

export function putAccount(account: Account): void {
  accounts.set(account.id, account);
}

export function getAccount(id: string): Account | undefined {
  return accounts.get(id);
}

/** Test helper: wipe registry between cases. */
export function resetAccountsForTests(): void {
  accounts.clear();
}
