import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

// The picker is neutral ground — it isn't "owned" by HR, PMO or Finance, so
// its own brand.* tokens are a plain neutral ink, never one product's hue.
// The only place a product color appears is a system card's icon swatch,
// which reads accent.pmo / accent.finance / accent.hr below — each sourced
// from that system's own DESIGN.md, never invented here.
const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        ink: {
          50: { value: "#f7f8fa" },
          100: { value: "#eef0f3" },
          600: { value: "#374151" },
          700: { value: "#1f2937" },
          800: { value: "#111827" },
        },
        alert: {
          100: { value: "#fdecea" },
          600: { value: "#b42318" },
          700: { value: "#912018" },
        },
        // Per-system brand tokens, one triad each — see hr_frontend/
        // pmo_frontend/accountant_front DESIGN.md for provenance.
        pmoBlue: {
          50: { value: "#eef2f6" },
          500: { value: "#1d7df3" },
          600: { value: "#0a6feb" },
        },
        financeEmerald: {
          tint: { value: "oklch(93% 0.035 150)" },
          solid: { value: "oklch(28% 0.09 155)" },
          text: { value: "oklch(32% 0.09 155)" },
        },
        hrMaroon: {
          50: { value: "#f7eff2" },
          500: { value: "#541628" },
          600: { value: "#451120" },
        },
      },
      fonts: {
        body: { value: "'Inter', 'Segoe UI', system-ui, sans-serif" },
      },
      radii: {
        DEFAULT: { value: "8px" },
      },
      easings: {
        erpOut: { value: "cubic-bezier(0.16, 1, 0.3, 1)" },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          canvas: { value: "{colors.ink.50}" },
          surface: { value: "#ffffff" },
          sunken: { value: "{colors.ink.100}" },
        },
        fg: {
          default: { value: "{colors.ink.800}" },
          muted: { value: "{colors.ink.600}" },
          subtle: { value: "#9ca3af" },
        },
        border: {
          default: { value: "#e5e7eb" },
          subtle: { value: "#f0f1f3" },
          emphasis: { value: "#d1d5db" },
        },
        // The picker's own identity — deliberately neutral ink, not a brand hue.
        brand: {
          solid: { value: "{colors.ink.800}" },
          contrast: { value: "{colors.white}" },
          fg: { value: "{colors.ink.700}" },
          solidHover: { value: "{colors.ink.700}" },
        },
        status: {
          alert: {
            bg: { value: "{colors.alert.100}" },
            fg: { value: "{colors.alert.600}" },
          },
          success: {
            bg: { value: "#e7f5ec" },
            fg: { value: "#1a7f4f" },
          },
        },
        // One triad per accessible system, used only by SystemCard's icon
        // swatch (see components/SystemCard.tsx) — never anywhere else.
        accent: {
          pmo: {
            solid: { value: "{colors.pmoBlue.500}" },
            tint: { value: "{colors.pmoBlue.50}" },
            text: { value: "{colors.pmoBlue.600}" },
          },
          finance: {
            solid: { value: "{colors.financeEmerald.solid}" },
            tint: { value: "{colors.financeEmerald.tint}" },
            text: { value: "{colors.financeEmerald.text}" },
          },
          hr: {
            solid: { value: "{colors.hrMaroon.500}" },
            tint: { value: "{colors.hrMaroon.50}" },
            text: { value: "{colors.hrMaroon.600}" },
          },
        },
      },
    },
  },
  globalCss: {
    "html, body, #root": {
      height: "100%",
    },
    body: {
      bg: "bg.canvas",
      color: "fg.default",
      fontFamily: "body",
      fontSize: "15px",
    },
    "*:focus-visible": {
      outline: "2px solid",
      outlineColor: "brand.solid",
      outlineOffset: "2px",
    },
  },
})

export const system = createSystem(defaultConfig, config)
