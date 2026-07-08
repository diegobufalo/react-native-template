import styled, { css } from 'styled-components/native'

type Variant = 'primary' | 'ghost' | 'danger'

// Props transientes ($) não vazam para o componente nativo
const Pressable = styled.Pressable<{ $variant: Variant; disabled?: boolean }>`
  border-radius: ${({ theme }) => theme.radii.sm}px;
  padding: ${({ theme }) => `${theme.spacing.sm}px ${theme.spacing.md}px`};
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

  ${({ theme, $variant }) => {
    switch ($variant) {
      case 'ghost':
        return css`
          background-color: transparent;
          border: 1px solid ${theme.colors.border};
        `
      case 'danger':
        return css`
          background-color: ${theme.colors.danger};
        `
      default:
        return css`
          background-color: ${theme.colors.primary};
        `
    }
  }}
`

const Label = styled.Text<{ $variant: Variant }>`
  font-size: ${({ theme }) => theme.font.sizes.sm}px;
  font-weight: 600;
  color: ${({ theme, $variant }) => ($variant === 'ghost' ? theme.colors.text : '#ffffff')};
`

interface ButtonProps {
  title: string
  onPress: () => void
  variant?: Variant
  disabled?: boolean
}

export function Button({ title, onPress, variant = 'primary', disabled }: ButtonProps) {
  return (
    <Pressable
      $variant={variant}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
    >
      <Label $variant={variant}>{title}</Label>
    </Pressable>
  )
}
