import { fireEvent, screen, waitFor } from '@testing-library/react-native'
import { renderWithTheme } from '@/test/render'
import { UserForm } from './UserForm'

describe('UserForm', () => {
  it('mostra erros de validação e não submete com dados inválidos', async () => {
    const onSubmit = jest.fn()
    await renderWithTheme(<UserForm onSubmit={onSubmit} />)

    await fireEvent.changeText(screen.getByLabelText('Nome'), 'D')
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'email-invalido')
    await fireEvent.press(screen.getByRole('button', { name: /Criar usuário/ }))

    expect(await screen.findByText('Informe ao menos 2 caracteres')).toBeOnTheScreen()
    expect(screen.getByText('E-mail inválido')).toBeOnTheScreen()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submete e limpa o formulário com dados válidos', async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined)
    await renderWithTheme(<UserForm onSubmit={onSubmit} />)

    await fireEvent.changeText(screen.getByLabelText('Nome'), 'Diego')
    await fireEvent.changeText(screen.getByLabelText('E-mail'), 'diego@example.com')
    await fireEvent.press(screen.getByRole('button', { name: /Criar usuário/ }))

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({ name: 'Diego', email: 'diego@example.com' }),
    )
    await waitFor(() => expect(screen.getByLabelText('Nome')).toHaveDisplayValue(''))
  })
})
