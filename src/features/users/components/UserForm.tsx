import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import styled from 'styled-components/native'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { TextField } from '@/components/TextField'

const userSchema = z.object({
  name: z.string().trim().min(2, 'Informe ao menos 2 caracteres'),
  email: z.email('E-mail inválido'),
})

export type UserFormData = z.infer<typeof userSchema>

const Form = styled.View`
  gap: ${({ theme }) => theme.spacing.md}px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md}px;
  padding: ${({ theme }) => theme.spacing.lg}px;
`

interface UserFormProps {
  onSubmit: (data: UserFormData) => Promise<unknown>
}

export function UserForm({ onSubmit }: UserFormProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: { name: '', email: '' },
  })

  const submit = handleSubmit(async (data) => {
    await onSubmit(data)
    reset()
  })

  return (
    <Form>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            label="Nome"
            placeholder="Nome completo"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            label="E-mail"
            placeholder="voce@exemplo.com"
            autoCapitalize="none"
            keyboardType="email-address"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />
      <Button
        title={isSubmitting ? 'Salvando…' : 'Criar usuário'}
        onPress={submit}
        disabled={isSubmitting}
      />
    </Form>
  )
}
