// React Query na frente do service. No mobile a lista é infinita
// (scroll), então useInfiniteQuery no lugar da paginação por botões.
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { usersService } from '../services/users.service'

const USERS_KEY = 'users'

export function useUsers(size = 20) {
  return useInfiniteQuery({
    queryKey: [USERS_KEY],
    queryFn: ({ pageParam }) => usersService.list(pageParam, size),
    initialPageParam: 0,
    getNextPageParam: (lastPage) =>
      (lastPage.page + 1) * lastPage.size < lastPage.total ? lastPage.page + 1 : undefined,
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: usersService.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: usersService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [USERS_KEY] }),
  })
}
