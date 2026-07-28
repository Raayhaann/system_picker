import { Image, type ImageProps } from "@chakra-ui/react"

const APP_LOGO = {
  en: {
    full: "/future%20logo%20svg.svg",
    mark: "/future%20logo%20without%20text.svg",
  },
  ar: {
    full: "/ar_white_future.svg",
    mark: "/ar_white_future.svg",
  },
} as const

type BrandWordmarkProps = {
  language?: string
  collapsed?: boolean
} & Omit<ImageProps, "src" | "alt">

function isArabicLanguage(language?: string) {
  return String(language || "").startsWith("ar")
}

function getAppLogoSrc(language?: string, collapsed = false) {
  const logos = isArabicLanguage(language) ? APP_LOGO.ar : APP_LOGO.en
  return collapsed ? logos.mark : logos.full
}

// Same logo mapping as hr_frontend/src/theme/brandLogo.js. The picker renders
// the English logo in monochrome black so it stays neutral instead of inheriting
// HR/PMO/Finance brand colors.
export function BrandWordmark({
  language = "en",
  collapsed = false,
  ...props
}: BrandWordmarkProps) {
  const isArabic = isArabicLanguage(language)

  return (
    <Image
      src={getAppLogoSrc(language, collapsed)}
      alt="Future"
      h={collapsed ? "26px" : "32px"}
      w="auto"
      objectFit="contain"
      flexShrink="0"
      filter={isArabic ? undefined : "grayscale(1) brightness(0)"}
      {...props}
    />
  )
}
