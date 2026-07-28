import { useState } from "react"
import type { ReactNode } from "react"
import {
  Box,
  Field,
  IconButton,
  Input,
  InputGroup,
  type InputProps,
} from "@chakra-ui/react"
import { EyeIcon, EyeOffIcon } from "@/components/icons"

const labelProps = {
  fontSize: "sm",
  fontWeight: "600",
  color: "fg.default",
  mb: "1.5",
} as const

const inputProps = {
  size: "lg",
  bg: "bg.sunken",
  borderColor: "border.default",
  borderRadius: "lg",
  color: "fg.default",
  _placeholder: { color: "fg.subtle" },
} as const

function StartIcon({ children }: { children: ReactNode }) {
  return (
    <Box as="span" display="inline-flex" color="fg.subtle" fontSize="18px">
      {children}
    </Box>
  )
}

type FormTextFieldProps = {
  id: string
  label: string
  icon?: ReactNode
  errorText?: string
} & Omit<InputProps, "id">

// Labeled text input with an optional leading icon and error text — same
// pattern as accountant_front/src/components/ui/form-fields.
export function FormTextField({
  id,
  label,
  icon,
  errorText,
  ...rest
}: FormTextFieldProps) {
  return (
    <Field.Root invalid={Boolean(errorText)}>
      <Field.Label htmlFor={id} {...labelProps}>
        {label}
      </Field.Label>
      <InputGroup startElement={icon ? <StartIcon>{icon}</StartIcon> : undefined}>
        <Input id={id} {...inputProps} {...rest} />
      </InputGroup>
      {errorText ? <Field.ErrorText>{errorText}</Field.ErrorText> : null}
    </Field.Root>
  )
}

type FormPasswordFieldProps = {
  id: string
  label: string
  icon?: ReactNode
  errorText?: string
  showLabel: string
  hideLabel: string
} & Omit<InputProps, "id" | "type">

// Password input with a leading icon and a trailing show/hide toggle.
export function FormPasswordField({
  id,
  label,
  icon,
  errorText,
  showLabel,
  hideLabel,
  ...rest
}: FormPasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Field.Root invalid={Boolean(errorText)}>
      <Field.Label htmlFor={id} {...labelProps}>
        {label}
      </Field.Label>
      <InputGroup
        startElement={icon ? <StartIcon>{icon}</StartIcon> : undefined}
        endElement={
          <IconButton
            type="button"
            aria-label={visible ? hideLabel : showLabel}
            variant="ghost"
            size="xs"
            color="fg.subtle"
            pointerEvents="auto"
            onClick={() => setVisible((current) => !current)}
            _hover={{ bg: "bg.canvas", color: "fg.default" }}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </IconButton>
        }
      >
        <Input
          id={id}
          type={visible ? "text" : "password"}
          {...inputProps}
          {...rest}
        />
      </InputGroup>
      {errorText ? <Field.ErrorText>{errorText}</Field.ErrorText> : null}
    </Field.Root>
  )
}
