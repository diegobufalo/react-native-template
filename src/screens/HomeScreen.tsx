import styled from 'styled-components/native'

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.lg}px;
  gap: ${({ theme }) => theme.spacing.md}px;
`

const Title = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.xl}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`

const Text = styled.Text`
  font-size: ${({ theme }) => theme.font.sizes.md}px;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.textMuted};
`

export function HomeScreen() {
  return (
    <Container>
      <Title>Bem-vindo 👋</Title>
      <Text>
        Template Expo com estrutura feature-based: React Query para estado de servidor, Zustand
        para sessão, react-hook-form + zod nos formulários e styled-components/native no visual.
        Veja a feature de exemplo na aba Usuários.
      </Text>
    </Container>
  )
}
