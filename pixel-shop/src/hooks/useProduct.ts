import { skipToken, useQuery } from '@tanstack/react-query'
import { getProduct } from '../api/products'
import type { ApiError } from '../api/client'
import type { Product } from '../schemas/product'

export function useProduct(id: string | undefined) {
  return useQuery<Product, ApiError>({
    queryKey: ['product', id],
    queryFn: id ? () => getProduct(id) : skipToken,
    retry: (failureCount, error) => error.status !== 404 && failureCount < 1,
  })
}