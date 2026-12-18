import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { AccountError, createAccount } from "../src/index.ts";
import { resetAccountsForTests } from "../src/accounts/store.ts";

const previousKey = process.env.ACCOUNT_API_KEY;

afterEach(() => {
  resetAccountsForTests();
  if (previousKey === undefined) {
    delete process.env.ACCOUNT_API_KEY;
  } else {
    process.env.ACCOUNT_API_KEY = previousKey;
  }
});

describe("createAccount", () => {
  it("creates an account when the API key is present", () => {
    process.env.ACCOUNT_API_KEY = "test-key";
    const account = createAccount({ displayName: " Ada " });
    assert.equal(account.displayName, "Ada");
    assert.match(account.id, /^acct_\d+$/);
  });

  it("fails closed when the API key is missing", () => {
    delete process.env.ACCOUNT_API_KEY;
    assert.throws(() => createAccount({ displayName: "Ada" }), /missing API key/);
  });

  it("rejects an empty display name", () => {
    process.env.ACCOUNT_API_KEY = "test-key";
    assert.throws(
      () => createAccount({ displayName: "  " }),
      (err: unknown) => err instanceof AccountError && err.code === "invalid_name",
    );
  });
});
