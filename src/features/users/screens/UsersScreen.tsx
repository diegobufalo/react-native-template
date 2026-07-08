import { FlatList } from 'react-native'
import styled, { useTheme } from 'styled-components/native'
import { UserCard } from '../components/UserCard'
import { UserForm } from '../components/UserForm'
import { useCreateUser, useDeleteUser, useUsers } from '../hooks/useUsers'

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`

const Feedback = styled.Text<{ $error?: boolean }>`
  padding: ${({ theme }) => theme.spacing.md}px;
  text-align: center;
  color: ${({ theme, $error }) => ($error ? theme.colors.danger : theme.colors.textMuted)};
`

const FormWrapper = styled.View`
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
`

export function UsersScreen() {
  const theme = useTheme()
  const { data, isPending, isError, refetch, isRefetching, fetchNextPage, hasNextPage } =
    useUsers()
  const createUser = useCreateUser()
  const deleteUser = useDeleteUser()

  const users = data?.pages.flatMap((page) => page.data) ?? []

  return (
    <Container>
      <FlatList
        data={users}
        keyExtractor={(user) => user.id}
        contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.sm }}
        ListHeaderComponent={
          <FormWrapper>
            <UserForm onSubmit={(formData) => createUser.mutateAsync(formData)} />
            {createUser.isError && <Feedback $error>Não foi possível criar o usuário.</Feedback>}
          </FormWrapper>
        }
        ListEmptyComponent={
          isPending ? (
            <Feedback>Carregando…</Feedback>
          ) : isError ? (
            <Feedback $error>Erro ao carregar os usuários. A API está no ar?</Feedback>
          ) : (
            <Feedback>Nenhum usuário cadastrado ainda.</Feedback>
          )
        }
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onDelete={(id) => deleteUser.mutate(id)}
            isDeleting={deleteUser.isPending}
          />
        )}
        onEndReached={() => hasNextPage && fetchNextPage()}
        onEndReachedThreshold={0.4}
        refreshing={isRefetching}
        onRefresh={refetch}
      />
    </Container>
  )
}
