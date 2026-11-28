import client from './client'
import { orderSchema } from '../schemas/order'
import type { Order } from '../schemas/order'

export type NewOrder = Omit<Order, 'id'>

export async function createOrder(order: NewOrder): Promise<Order> {
  const { data } = await client.post('/orders', order)
  return orderSchema.parse(data)
}

export async function getOrder(id: string): Promise<Order> {
  const { data } = await client.get(`/orders/${id}`)
  return orderSchema.parse(data)
}