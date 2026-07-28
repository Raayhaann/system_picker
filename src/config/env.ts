// Resolves the API base URL for every request. Local dev always uses the
// proxied `/api/v1` (same-origin, cookie/CORS-safe) — same pattern as
// accountant_front/src/config/env.ts.
const PRODUCTION_BASE_URL = "https://api.pmo.future-ai.ly/api/v1"
const PROXY_BASE_URL = "/api/v1"

export function getApiBaseUrl(): string {
  if (import.meta.env.DEV) {
    return PROXY_BASE_URL
  }

  const explicit = import.meta.env.VITE_API_BASE_URL
  if (explicit) {
    return explicit.replace(/\/+$/, "")
  }

  return PRODUCTION_BASE_URL
}
