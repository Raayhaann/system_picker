import { apiRequest, setCsrfToken } from "@/api/http"
import type { SystemAccess } from "@/api/types"
import { normalizeEmail } from "@/utils/email"

type CsrfResponse = { csrfToken: string }

export type LoginResponse = {
  user: { id: number; email: string; name: string }
  systems: SystemAccess[]
}

export type MeResponse = {
  username: string
  email: string
  systems: SystemAccess[]
}

// Fetches and caches the CSRF token. Called before every mutating auth request.
export async function fetchCsrf(): Promise<void> {
  const data = await apiRequest<CsrfResponse>("/csrf/")
  setCsrfToken(data.csrfToken)
}

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  await fetchCsrf()
  return apiRequest<LoginResponse>("/login/", {
    method: "POST",
    body: { email: normalizeEmail(email), password },
  })
}

// No `?app=` here — the picker is neutral ground, not one of the three
// systems, so it only ever asks "what can this user reach", never "am I
// allowed on this subdomain".
export async function fetchMe(options?: { signal?: AbortSignal }): Promise<MeResponse> {
  return apiRequest<MeResponse>("/me/", options)
}

// Logout always clears client state even if the network call fails, so
// callers treat it as best-effort and never block sign-out on it.
export async function logoutRequest(): Promise<void> {
  try {
    await fetchCsrf()
    await apiRequest("/logout/", { method: "POST" })
  } catch {
    // Ignored on purpose — the caller clears local session regardless.
  }
}
