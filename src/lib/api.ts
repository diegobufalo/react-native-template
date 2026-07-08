// Instância única do axios — componente nunca chama o axios diretamente,
// sempre passa por um service + hook de query/mutation.
import axios from 'axios'
import { useAuthStore } from '@/store/auth'

export const api = axios.create({
  // No emulador Android use http://10.0.2.2:8080 (localhost não funciona);
  // em dispositivo físico, o IP da sua máquina — ajuste no .env
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10_000,
})

// Token e tratamento de 401 centralizados
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) void useAuthStore.getState().logout()
    return Promise.reject(error)
  },
)
