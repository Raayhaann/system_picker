import { Box, Text } from "@chakra-ui/react"

// Inline error banner using the shared alert status tokens — same pattern as
// accountant_front/src/components/ui/form-error. Renders nothing when empty.
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null

  return (
    <Box
      role="alert"
      borderRadius="lg"
      borderWidth="1px"
      borderColor="status.alert.fg"
      bg="status.alert.bg"
      px="3.5"
      py="2.5"
    >
      <Text fontSize="sm" color="status.alert.fg" lineHeight="1.5">
        {message}
      </Text>
    </Box>
  )
}
