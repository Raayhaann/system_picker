import { Box, chakra, Flex, Text } from "@chakra-ui/react"
import { PlusIcon } from "@/components/icons"

/** Dashed placeholder for a system the signed-in user has not been granted yet. */
export function RequestAccessCard({ label, caption }: { label: string; caption: string }) {
  return (
    <chakra.button
      type="button"
      disabled
      display="flex"
      flexDirection="column"
      alignItems="flex-start"
      gap="2.5"
      minH="190px"
      p="5"
      borderWidth="1px"
      borderStyle="dashed"
      borderColor="border.default"
      borderRadius="2xl"
      bg="transparent"
      color="fg.subtle"
      cursor="not-allowed"
      textAlign="left"
    >
      <Flex align="center" justify="center" w="9" h="9" borderRadius="lg" bg="bg.sunken" color="fg.subtle">
        <PlusIcon />
      </Flex>
      <Text mt="1.5" fontSize="lg" fontWeight="700" color="fg.muted" lineHeight="1.15">
        {label}
      </Text>
      <Text minH="40px" fontSize="sm" color="fg.subtle" lineHeight="1.25">
        {caption}
      </Text>
      <Box w="full" h="1px" bg="border.subtle" mt="2" mb="1" />
      <Text fontSize="sm" fontWeight="500" color="fg.subtle">
        Request access
      </Text>
    </chakra.button>
  )
}
