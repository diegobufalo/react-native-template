import type { ComponentProps } from 'react'
import styled from 'styled-components/native'

const Field = styled.View`
  gap: ${({ theme }) => theme.spacing.xs}px;
`

const Label = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.sm}px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`

const Input = styled.TextInput<{ $hasError?: boolean }>`
  border: 1px solid
    ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: ${({ theme }) => `${theme.spacing.sm}px ${theme.spacing.md}px`};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`

const ErrorMessage = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.sm}px;
  color: ${({ theme }) => theme.colors.danger};
`

interface TextFieldProps extends ComponentProps<typeof Input> {
  label: string
  error?: string
}

export function TextField({ label, error, ...inputProps }: TextFieldProps) {
  return (
    <Field>
      <Label>{label}</Label>
      <Input $hasError={Boolean(error)} accessibilityLabel={label} {...inputProps} />
      {error && <ErrorMessage accessibilityRole="alert">{error}</ErrorMessage>}
    </Field>
  )
}
