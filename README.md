# System Picker

Neutral entry point for the Future ERP suite. After signing in, this app calls
the shared Django backend, resolves which of HR, PMO and Finance the current
user can reach, and either redirects straight into the single accessible
system or shows a workspace picker.

Intended to be deployed at the bare `future-ai.ly` domain, alongside
`hr.future-ai.ly`, `pmo.future-ai.ly` and `accountant.future-ai.ly`. All four
share one Django JWT cookie (`domain=.future-ai.ly`), so no token-in-URL
handoff is needed between apps.

Built with the same stack and component conventions as `accountant_front`:
React + TypeScript + Vite + Chakra UI v3, with a semantic-token theme
(`bg.*`/`fg.*`/`border.*`/`brand.*`/`accent.*`) instead of raw colors on
components, and the same `Field`/`InputGroup`-based form fields.

## Scripts

- `npm run dev` starts the development server
- `npm run build` type-checks and creates the production build
- `npm run lint` runs ESLint
- `npm run preview` previews the production build locally

## How it decides what to show

`src/context/AuthContext.tsx` calls `GET /me/` on load (cookie-first, no
locally stored token — the picker never holds its own bearer token). Based on
the resolved `systems` list, `src/App.tsx` picks one of:

- **Zero systems** — a "no access" state (see `src/pages/Picker.tsx`)
- **One system** — an immediate redirect to that system's URL, no picker shown
- **Two or more systems** — the picker grid, one `SystemCard` per accessible
  system, plus dashed `RequestAccessCard`s for systems the user doesn't have
  yet (`src/config/systems.ts` holds the full catalog)

## Branding

This app is deliberately neutral — it isn't "owned" by HR, PMO or Finance.
`src/theme/system.ts` gives the app its own neutral `brand.*` tokens (plain
ink, not a product hue) and a separate `accent.pmo` / `accent.finance` /
`accent.hr` triad per system, sourced from that system's own DESIGN.md. Only
`SystemCard`'s icon swatch reads the `accent.*` tokens — everything else
(typography, card shape, spacing, the login form) stays neutral.
