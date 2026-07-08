// Funções puras de chamada — sem estado, sem React.
import { api } from '@/lib/api'
import type { Page } from '@/types/api'
import type { CreateUserDTO, User } from '../types'

export const usersService = {
  list: async (page = 0, size = 20) =>
    (await api.get<Page<User>>('/users', { params: { page, size } })).data,

  create: async (payload: CreateUserDTO) => (await api.post<User>('/users', payload)).data,

  remove: async (id: string) => {
    await api.delete(`/users/${id}`)
  },
}
