/* eslint-disable react-refresh/only-export-components -- the provider and its
   consumer hook (useAuth) are intentionally colocated in this module. */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import type { ReactNode } from "react"
import { fetchMe, loginRequest, logoutRequest } from "@/api/accounts"
import type { AuthUser, SystemAccess } from "@/api/types"

export type AuthStatus = "loading" | "authenticated" | "unauthenticated"

type AuthContextValue = {
  status: AuthStatus
  user: AuthUser | null
  systems: SystemAccess[]
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("loading")
  const [user, setUser] = useState<AuthUser | null>(null)
  const [systems, setSystems] = useState<SystemAccess[]>([])

  // Cookie-first: the picker never holds its own token, so bootstrap just
  // asks `/me/` and trusts the shared `access_token` cookie set by whichever
  // app the user logged into.
  useEffect(() => {
    let cancelled = false
    async function bootstrap() {
      try {
        const me = await fetchMe()
        if (cancelled) return
        setUser({ username: me.username, email: me.email, name: me.username })
        setSystems(me.systems ?? [])
        setStatus("authenticated")
      } catch {
        if (cancelled) return
        setUser(null)
        setSystems([])
        setStatus("unauthenticated")
      }
    }
    void bootstrap()
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginRequest(email, password)
    setUser({ username: res.user.name, email: res.user.email, name: res.user.name })
    setSystems(res.systems ?? [])
    setStatus("authenticated")
  }, [])

  const logout = useCallback(async () => {
    await logoutRequest()
    setUser(null)
    setSystems([])
    setStatus("unauthenticated")
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, systems, login, logout }),
    [status, user, systems, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
