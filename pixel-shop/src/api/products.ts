import client from './client'
import { productSchema, categorySchema } from '../schemas/product'
import type { Category, Product } from '../schemas/product'

export type ProductParams = {
  category?: string
  q?: string
  _sort?: string
  _order?: string
  _limit?: number
}

export async function getProducts(params: ProductParams = {}): Promise<Product[]> {
  const { data } = await client.get('/products', { params })
  return productSchema.array().parse(data)
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await client.get(`/products/${id}`)
  return productSchema.parse(data)
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await client.get('/categories')
  return categorySchema.array().parse(data)
}