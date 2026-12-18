/**
 * Shared gates. One module, named checks — callers import, never paste.
 * Create gate and Transfer gate are siblings here on purpose (ADR 0003).
 */

export function requireCreateAllowed(apiKey: string | undefined): void {
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("missing API key: set ACCOUNT_API_KEY to create an account");
  }
}

export function requireTransferAllowed(apiKey: string | undefined): void {
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("missing API key: set ACCOUNT_API_KEY to transfer an account");
  }
}

export function maxDisplayNameLength(): number {
  return 64;
}
