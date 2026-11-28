import client from './client'
import type { NewsletterValues } from '../schemas/newsletter'

export async function subscribe({ email }: NewsletterValues): Promise<void> {
  const { data: existing } = await client.get<unknown[]>('/subscribers', { params: { email } })

  if (existing.length > 0) {
    throw new Error('این ایمیل قبلاً عضو شده')
  }

  await client.post('/subscribers', { email, createdAt: new Date().toISOString() })
}