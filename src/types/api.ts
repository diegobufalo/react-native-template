// Tipos do contrato front <-> API (ver guia, seção 7)

/** Envelope de paginação padrão: ?page=0&size=20 */
export interface Page<T> {
  data: T[]
  page: number
  size: number
  total: number
}

/** Formato único de erro de todas as APIs */
export interface ApiError {
  status: number
  error: string
  message: string
  timestamp: string
}
