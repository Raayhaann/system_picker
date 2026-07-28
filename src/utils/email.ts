/** Normalize email for API submission, matching backend normalization. */
export function normalizeEmail(value: string): string {
  return String(value ?? "").trim().toLowerCase()
}
