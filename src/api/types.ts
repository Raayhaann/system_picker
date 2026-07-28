export type SystemAccessLevel = "full" | "view"

export type SystemAccess = {
  code: "hr" | "pmo" | "finance"
  label: string
  caption: string
  url: string
  access: SystemAccessLevel
}

export type AuthUser = {
  name?: string
  username: string
  email: string
}
