import { getApiBaseUrl } from "@/config/env"

// The picker is neutral ground: it never stores a bearer token client-side.
// Every app that has already logged in shares the same `access_token` cookie
// (domain `.future-ai.ly`), so `credentials: "include"` alone is enough to
// authenticate here — see pmo_backend/apps/core/authentication.py.

export class ApiError extends Error {
  readonly status: number
  readonly body: unknown

  constructor(status: number, body: unknown, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.body = body
  }
}

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"])

// CSRF token is fetched via `GET /csrf/` and cached in memory, then echoed
// back on the next mutating request as `X-CSRFToken` — same contract as the
// other three frontends.
let csrfToken: string | null = null

export function setCsrfToken(token: string | null): void {
  csrfToken = token
}

export type ApiRequestOptions = {
  method?: string
  body?: unknown
  signal?: AbortSignal
}

export function buildApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${getApiBaseUrl().replace(/\/$/, "")}${normalizedPath}`
}

function parseBody(raw: string): unknown {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return raw
  }
}

// Derives a readable error message from a DRF-style error body:
// `non_field_errors`, then `detail`, then the first field error.
function deriveMessage(body: unknown): string | undefined {
  if (!body || typeof body !== "object") return undefined
  const record = body as Record<string, unknown>

  const nonField = record.non_field_errors
  if (Array.isArray(nonField) && nonField.length > 0) {
    return String(nonField[0])
  }
  if (typeof record.detail === "string") {
    return record.detail
  }
  for (const value of Object.values(record)) {
    if (Array.isArray(value) && value.length > 0) return String(value[0])
    if (typeof value === "string") return value
  }
  return undefined
}

/** User-facing message from an ApiError or unknown thrown value. */
export function getApiErrorMessage(error: unknown, fallback = "Request failed"): string {
  if (error instanceof ApiError && error.message) return error.message
  if (error && typeof error === "object" && "message" in error) {
    const message = String((error as { message?: string }).message || "").trim()
    if (message) return message
  }
  return fallback
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { method = "GET", body, signal } = options
  const headers: Record<string, string> = {}
  if (body !== undefined) headers["Content-Type"] = "application/json"
  if (MUTATING_METHODS.has(method.toUpperCase()) && csrfToken) {
    headers["X-CSRFToken"] = csrfToken
  }

  const response = await fetch(buildApiUrl(path), {
    method,
    credentials: "include",
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  })

  const data = parseBody(await response.text())

  if (!response.ok) {
    throw new ApiError(response.status, data, deriveMessage(data) ?? response.statusText)
  }

  return data as T
}
