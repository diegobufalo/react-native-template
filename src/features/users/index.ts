// Barrel export: a API pública da feature. Outras partes do app importam daqui,
// nunca dos arquivos internos.
export { UserForm, type UserFormData } from './components/UserForm'
export { UserCard } from './components/UserCard'
export { UsersScreen } from './screens/UsersScreen'
export { useCreateUser, useDeleteUser, useUsers } from './hooks/useUsers'
export type { CreateUserDTO, User } from './types'
