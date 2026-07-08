// Estado de client (sessão) — estado de servidor vive no React Query.
// O token fica em memória para uso síncrono nos interceptors e é
// persistido no storage seguro; chame hydrate() no boot do app.
import { create } from 'zustand'
import { tokenStorage } from '@/services/tokenStorage'

interface AuthState {
  token: string | null
  hydrated: boolean
  hydrate: () => Promise<void>
  setToken: (token: string) => Promise<void>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>()((set) => ({
  token: null,
  hydrated: false,

  hydrate: async () => {
    const token = await tokenStorage.load()
    set({ token, hydrated: true })
  },

  setToken: async (token) => {
    await tokenStorage.save(token)
    set({ token })
  },

  logout: async () => {
    await tokenStorage.clear()
    set({ token: null })
  },
}))
