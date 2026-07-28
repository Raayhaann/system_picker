import { useState } from "react"
import type { FormEvent } from "react"
import { Button, chakra, Stack } from "@chakra-ui/react"
import { getApiErrorMessage } from "@/api/http"
import { useAuth } from "@/context/AuthContext"
import { LockIcon, MailIcon } from "@/components/icons"
import { FormError } from "@/components/ui/form-error"
import { FormPasswordField, FormTextField } from "@/components/ui/form-fields"

export function LoginForm() {
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await login(email, password)
      // On success AuthContext flips status to "authenticated"; App.tsx
      // handles what to render next, so nothing else to do here.
    } catch (err) {
      setError(getApiErrorMessage(err, "Invalid email or password."))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <chakra.form onSubmit={handleSubmit} noValidate>
      <Stack gap="5">
        <FormError message={error} />

        <FormTextField
          id="email"
          type="email"
          label="Email"
          placeholder="you@company.com"
          icon={<MailIcon />}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />

        <FormPasswordField
          id="password"
          label="Password"
          placeholder="••••••••"
          icon={<LockIcon />}
          showLabel="Show password"
          hideLabel="Hide password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        <Button
          type="submit"
          size="lg"
          w="full"
          bg="brand.solid"
          color="brand.contrast"
          fontWeight="700"
          borderRadius="lg"
          _hover={{ bg: "brand.solidHover" }}
          loading={submitting}
          loadingText="Signing in…"
        >
          Sign in
        </Button>
      </Stack>
    </chakra.form>
  )
}
