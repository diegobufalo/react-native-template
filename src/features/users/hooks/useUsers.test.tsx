// No mobile, o mock fica na fronteira do service (jest.mock): o hook e a
// lógica de paginação infinita são exercitados de verdade pelo React Query.
import { act, renderHook, waitFor } from '@testing-library/react-native'
import { QueryWrapper } from '@/test/render'
import type { Page } from '@/types/api'
import { usersService } from '../services/users.service'
import type { User } from '../types'
import { useCreateUser, useUsers } from './useUsers'

jest.mock('../services/users.service')

const mockedService = jest.mocked(usersService)

function makeUser(index: number): User {
  return {
    id: `id-${index}`,
    name: `Usuário ${index}`,
    email: `user${index}@example.com`,
    createdAt: '2026-07-08T12:00:00Z',
    updatedAt: '2026-07-08T12:00:00Z',
  }
}

function makePage(page: number, size: number, total: number): Page<User> {
  const count = Math.min(size, total - page * size)
  return {
    data: Array.from({ length: count }, (_, i) => makeUser(page * size + i)),
    page,
    size,
    total,
  }
}

beforeEach(() => jest.clearAllMocks())

describe('useUsers', () => {
  it('carrega a primeira página e expõe se há próxima', async () => {
    mockedService.list.mockResolvedValue(makePage(0, 20, 30))

    const { result } = await renderHook(() => useUsers(20), { wrapper: QueryWrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(mockedService.list).toHaveBeenCalledWith(0, 20)
    expect(result.current.data?.pages[0].data).toHaveLength(20)
    expect(result.current.hasNextPage).toBe(true)
  })

  it('busca a página seguinte com o pageParam correto', async () => {
    mockedService.list.mockImplementation((page = 0, size = 20) =>
      Promise.resolve(makePage(page, size, 30)),
    )

    const { result } = await renderHook(() => useUsers(20), { wrapper: QueryWrapper })
    // Importante: o resultado do React Query é um proxy que só re-notifica
    // propriedades já acessadas (tracked props) — espere pela propriedade
    // que o teste vai usar, não por um isSuccess genérico
    await waitFor(() => expect(result.current.hasNextPage).toBe(true))

    await act(async () => {
      await result.current.fetchNextPage()
    })

    expect(mockedService.list).toHaveBeenCalledTimes(2)
    await waitFor(() => expect(result.current.data?.pages).toHaveLength(2))
    expect(mockedService.list).toHaveBeenLastCalledWith(1, 20)
    expect(result.current.hasNextPage).toBe(false)
  })
})

describe('useCreateUser', () => {
  it('cria um usuário e devolve o registro com id', async () => {
    mockedService.create.mockResolvedValue(makeUser(99))

    const { result } = await renderHook(() => useCreateUser(), { wrapper: QueryWrapper })

    const created = await result.current.mutateAsync({
      name: 'Novo',
      email: 'user99@example.com',
    })

    expect(created.id).toBe('id-99')
    // React Query passa um contexto como 2º argumento do mutationFn
    expect(mockedService.create.mock.calls[0][0]).toEqual({
      name: 'Novo',
      email: 'user99@example.com',
    })
  })
})
