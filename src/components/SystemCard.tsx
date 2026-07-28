import { Box, chakra, Flex, Text } from "@chakra-ui/react"
import type { SystemAccess } from "@/api/types"
import { getSystemCatalogEntry } from "@/config/systems"
import {
  CheckCircleIcon,
  EyeIcon,
  FolderIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/icons"

/**
 * One accessible system. Per DESIGN.md convention across all three apps:
 * icon and text are shown together for access level — never color alone.
 */
export function SystemCard({ system }: { system: SystemAccess }) {
  const catalogEntry = getSystemCatalogEntry(system.code)
  const accentToken = catalogEntry?.accentToken ?? "pmo"
  const isFullAccess = system.access === "full"
  const displayLabel = catalogEntry?.label ?? system.label
  const displayCaption = catalogEntry?.caption ?? system.caption
  const Icon = system.code === "hr" ? UsersIcon : system.code === "finance" ? WalletIcon : FolderIcon

  return (
    <chakra.a
      href={system.url}
      display="flex"
      flexDirection="column"
      alignItems="flex-start"
      gap="2.5"
      minH="190px"
      p="5"
      borderWidth="1px"
      borderColor="border.default"
      borderRadius="2xl"
      bg="bg.surface"
      textDecoration="none"
      color="fg.default"
      transition="border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease"
      _hover={{
        borderColor: `accent.${accentToken}.solid`,
        boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
        transform: "translateY(-1px)",
      }}
    >
      <Flex
        align="center"
        justify="center"
        w="9"
        h="9"
        borderRadius="lg"
        bg={`accent.${accentToken}.tint`}
        color={`accent.${accentToken}.text`}
        borderWidth="1px"
        borderColor={`accent.${accentToken}.tint`}
        fontSize="lg"
      >
        <Icon />
      </Flex>
      <Text mt="1.5" fontSize="lg" fontWeight="700" color="fg.default" lineHeight="1.15">
        {displayLabel}
      </Text>
      <Text minH="40px" fontSize="sm" color="fg.muted" lineHeight="1.25">
        {displayCaption}
      </Text>
      <Box w="full" h="1px" bg="border.subtle" mt="2" mb="1" />
      <Flex
        align="center"
        gap="1.5"
        fontSize="sm"
        fontWeight="700"
        color={isFullAccess ? `accent.${accentToken}.text` : "fg.muted"}
      >
        {isFullAccess ? <CheckCircleIcon /> : <EyeIcon />}
        {isFullAccess ? "Full access" : "View only"}
      </Flex>
    </chakra.a>
  )
}
