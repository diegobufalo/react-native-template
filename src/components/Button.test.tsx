import { fireEvent, screen } from '@testing-library/react-native'
import { renderWithTheme } from '@/test/render'
import { Button } from './Button'

describe('Button', () => {
  it('dispara onPress', async () => {
    const onPress = jest.fn()
    await renderWithTheme(<Button title="Salvar" onPress={onPress} />)

    await fireEvent.press(screen.getByRole('button', { name: 'Salvar' }))

    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('não dispara quando desabilitado', async () => {
    const onPress = jest.fn()
    await renderWithTheme(<Button title="Salvar" onPress={onPress} disabled />)

    await fireEvent.press(screen.getByRole('button', { name: 'Salvar' }))

    expect(onPress).not.toHaveBeenCalled()
  })
})
