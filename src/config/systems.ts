import type { SystemAccess } from "@/api/types"

/**
 * Full system catalog, independent of what the signed-in user can reach. Used
 * to render "Request access" cards for systems missing from `/me/`'s
 * `systems` list. Codes must match `pmo_backend/apps/accounts/portal_apps.py`.
 *
 * `accentToken` points at this system's own triad in `theme/system.ts`
 * (`accent.pmo` / `accent.finance` / `accent.hr`), sourced from that system's
 * own DESIGN.md — used only for this card's icon swatch, never elsewhere.
 */
export type SystemCatalogEntry = {
  code: SystemAccess["code"]
  label: string
  caption: string
  accentToken: "pmo" | "finance" | "hr"
}

export const SYSTEM_CATALOG: SystemCatalogEntry[] = [
  {
    code: "hr",
    label: "HR",
    caption: "People records, leave, payroll and hiring",
    accentToken: "hr",
  },
  {
    code: "finance",
    label: "Finance",
    caption: "Invoices, billing runs and client ledgers",
    accentToken: "finance",
  },
  {
    code: "pmo",
    label: "PMO",
    caption: "Projects, timelines, milestones and budgets",
    accentToken: "pmo",
  },
]

export function getSystemCatalogEntry(code: string): SystemCatalogEntry | null {
  return SYSTEM_CATALOG.find((entry) => entry.code === code) ?? null
}
