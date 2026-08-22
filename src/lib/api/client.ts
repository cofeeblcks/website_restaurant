import axios, { type AxiosError } from 'axios'
import type { ApiResponse } from '@/lib/api/types'
import { API_BASE_URL } from '@/lib/config'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function parseApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  const axiosError = error as AxiosError<ApiResponse<unknown>>
  const status = axiosError.response?.status ?? 0
  const data = axiosError.response?.data

  if (data?.status === 'error') {
    return new ApiError(data.message ?? 'Ha ocurrido un error.', status)
  }

  if (axiosError.message === 'Network Error') {
    return new ApiError(
      'No se pudo conectar con el servidor. Verifica que la API esté en ejecución.',
      0,
    )
  }

  return new ApiError(axiosError.message || 'Ha ocurrido un error inesperado.', status)
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ApiResponse<unknown>>) => Promise.reject(parseApiError(error)),
)

export default api
