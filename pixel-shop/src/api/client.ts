import axios from 'axios'
import type { AxiosError } from 'axios'

export class ApiError extends Error {
  status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  timeout: 10000,
})

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const message = error.response
      ? 'مشکلی در دریافت اطلاعات از سرور پیش آمد'
      : 'ارتباط با سرور برقرار نشد'
    return Promise.reject(new ApiError(message, error.response?.status))
  }
)

export default client