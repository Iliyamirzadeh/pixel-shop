import client from './client'
import { storedUserSchema, userSchema } from '../schemas/auth'
import type { LoginValues, RegisterValues, User } from '../schemas/auth'

type RegisterPayload = Pick<RegisterValues, 'name' | 'email' | 'password'>

export async function registerUser({ name, email, password }: RegisterPayload): Promise<User> {
  const { data: existing } = await client.get<unknown[]>('/users', { params: { email } })

  if (existing.length > 0) {
    throw new Error('با این ایمیل قبلاً ثبت‌نام شده')
  }

  const { data } = await client.post('/users', { name, email, password })
  return userSchema.parse(data)
}

export async function loginUser({ email, password }: LoginValues): Promise<User> {
  const { data } = await client.get('/users', { params: { email } })
  const users = storedUserSchema.array().parse(data)
  const found = users.find((user) => user.password === password)

  if (!found) {
    throw new Error('ایمیل یا رمز عبور اشتباه است')
  }

  return userSchema.parse(found)
}