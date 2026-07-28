import { useMemo } from "react"
import { Box, Button, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react"
import { useAuth } from "@/context/AuthContext"
import { SYSTEM_CATALOG } from "@/config/systems"
import { SystemCard } from "@/components/SystemCard"
import { RequestAccessCard } from "@/components/RequestAccessCard"
import type { SystemAccess } from "@/api/types"
import { BrandWordmark } from "@/components/BrandWordmark"

/**
 * Renders either the "no access" state (zero systems) or the workspace
 * picker (two or more systems). Single-system users are redirected before
 * this ever renders — see App.tsx.
 */
export default function Picker() {
  const { user, systems, logout } = useAuth()
  const orderedSystems = useMemo(
    () =>
      SYSTEM_CATALOG.map((entry) => systems.find((system) => system.code === entry.code)).filter(
        (system): system is SystemAccess => Boolean(system),
      ),
    [systems],
  )
  const missingSystems = SYSTEM_CATALOG.filter(
    (entry) => !systems.some((s) => s.code === entry.code),
  )

  return (
    <Flex direction="column" minH="100dvh" bg="bg.canvas">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        px={{ base: "5", md: "8" }}
        py="5"
        borderBottomWidth="1px"
        borderColor="border.default"
      >
        <BrandWordmark />
        <Flex align="center" gap="4">
          <Text fontSize="sm" color="fg.muted" display={{ base: "none", sm: "block" }}>
            Signed in as {user?.name ?? user?.username}
          </Text>
          <Button variant="plain" size="sm" color="fg.muted" _hover={{ color: "fg.default" }} onClick={logout}>
            Sign out
          </Button>
        </Flex>
      </Flex>

      <Box flex="1" maxW="920px" w="full" mx="auto" px={{ base: "5", md: "8" }} py={{ base: "10", md: "14" }}>
        {systems.length === 0 ? (
          <Box maxW="480px" pt="6">
            <Heading as="h1" fontSize="xl" color="fg.default" mb="2">
              You don't have access to any system yet
            </Heading>
            <Text color="fg.muted" fontSize="md" lineHeight="1.6">
              Your account is active, but no workspace has been assigned to it.
              Contact your administrator to request access.
            </Text>
          </Box>
        ) : (
          <>
            <Heading as="h1" fontSize={{ base: "2xl", md: "3xl" }} color="fg.default" mb="2">
              Choose a workspace
            </Heading>
            <Text color="fg.muted" fontSize="md" mb="8">
              Pick where you'd like to go — you can switch anytime without signing in again.
            </Text>
            <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={{ base: "4", md: "5" }}>
              {orderedSystems.map((system) => (
                <SystemCard key={system.code} system={system} />
              ))}
              {missingSystems.map((entry) => (
                <RequestAccessCard key={entry.code} label={entry.label} caption={entry.caption} />
              ))}
            </SimpleGrid>
          </>
        )}
      </Box>
    </Flex>
  )
}
