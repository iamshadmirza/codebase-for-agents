/**
 * Shared product gate. One truth for “is creation allowed.”
 * Callers must use requireCreateAllowed — do not reimplement this check.
 */
export function requireCreateAllowed(apiKey: string | undefined): void {
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("missing API key: set ACCOUNT_API_KEY to create an account");
  }
}

export function maxDisplayNameLength(): number {
  return 64;
}
