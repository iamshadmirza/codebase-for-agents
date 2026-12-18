import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  AccountError,
  createAccount,
  listTransferAudit,
  transferAccount,
} from "../src/index.ts";
import { resetAccountsForTests } from "../src/accounts/store.ts";
import { resetTransferForTests } from "../src/accounts/transfer.ts";

const previousKey = process.env.ACCOUNT_API_KEY;

afterEach(() => {
  resetAccountsForTests();
  resetTransferForTests();
  if (previousKey === undefined) {
    delete process.env.ACCOUNT_API_KEY;
  } else {
    process.env.ACCOUNT_API_KEY = previousKey;
  }
});

describe("transferAccount", () => {
  it("transfers toward a Destination Account and audits", () => {
    process.env.ACCOUNT_API_KEY = "test-key";
    const source = createAccount({ displayName: "Source" });
    const destination = createAccount({ displayName: "Dest" });
    const result = transferAccount({
      sourceAccountId: source.id,
      destinationAccountId: destination.id,
      requestKey: "req-1",
    });
    assert.equal(result.requestKey, "req-1");
    assert.equal(listTransferAudit().length, 1);
  });

  it("replays the same request_key payload", () => {
    process.env.ACCOUNT_API_KEY = "test-key";
    const source = createAccount({ displayName: "Source" });
    const destination = createAccount({ displayName: "Dest" });
    const first = transferAccount({
      sourceAccountId: source.id,
      destinationAccountId: destination.id,
      requestKey: "req-2",
    });
    const second = transferAccount({
      sourceAccountId: source.id,
      destinationAccountId: destination.id,
      requestKey: "req-2",
    });
    assert.deepEqual(first, second);
    assert.equal(listTransferAudit().length, 1);
  });

  it("fails closed on unknown Destination Account", () => {
    process.env.ACCOUNT_API_KEY = "test-key";
    const source = createAccount({ displayName: "Source" });
    assert.throws(
      () =>
        transferAccount({
          sourceAccountId: source.id,
          destinationAccountId: "acct_missing",
          requestKey: "req-3",
        }),
      (err: unknown) => err instanceof AccountError && err.code === "unknown_destination",
    );
  });
});
