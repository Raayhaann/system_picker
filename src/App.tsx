import { useEffect } from "react"
import { Center, Spinner, Text, VStack } from "@chakra-ui/react"
import { AuthProvider, useAuth } from "@/context/AuthContext"
import Login from "@/pages/Login"
import Picker from "@/pages/Picker"

function AuthGate() {
  const { status, systems } = useAuth()

  // Exactly one accessible system: skip the picker entirely and hand off to
  // it directly. The shared access_token cookie is already valid there.
  useEffect(() => {
    if (status === "authenticated" && systems.length === 1) {
      window.location.href = systems[0].url
    }
  }, [status, systems])

  if (status === "loading") {
    return (
      <Center minH="100dvh" bg="bg.canvas">
        <Spinner size="lg" color="brand.solid" />
      </Center>
    )
  }

  if (status === "unauthenticated") {
    return <Login />
  }

  if (systems.length === 1) {
    return (
      <Center minH="100dvh" bg="bg.canvas">
        <VStack gap="3">
          <Spinner size="lg" color="brand.solid" />
          <Text color="fg.muted" fontSize="sm">
            Redirecting you to your workspace…
          </Text>
        </VStack>
      </Center>
    )
  }

  return <Picker />
}

export default function App() {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  )
}
