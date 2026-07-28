import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import { BrandWordmark } from "@/components/BrandWordmark"
import { LoginForm } from "@/pages/Login/LoginForm"

export default function Login() {
  return (
    <Flex minH="100dvh" bg="bg.canvas" align="center" justify="center" px="4" py={{ base: "8", md: "12" }}>
      <Box w="full" maxW="420px">
        <Stack align="center" textAlign="center" gap="3" mb="6">
          <BrandWordmark h="34px" />
          <Heading as="h1" fontSize={{ base: "2xl", md: "3xl" }} color="fg.default" mt="1">
            Sign in
          </Heading>
          <Text color="fg.muted" lineHeight="1.7">
            One account for HR, PMO and Finance.
          </Text>
        </Stack>

        <Box
          bg="bg.surface"
          borderWidth="1px"
          borderColor="border.default"
          borderRadius="xl"
          boxShadow="lg"
          px={{ base: "5", md: "6" }}
          py={{ base: "6", md: "7" }}
        >
          <LoginForm />
        </Box>
      </Box>
    </Flex>
  )
}
