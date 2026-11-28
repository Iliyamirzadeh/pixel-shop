import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/products'
import type { ProductParams } from '../api/products'
import type { Product } from '../schemas/product'

export function useProducts(
  params: ProductParams = {},
  select?: (products: Product[]) => Product[]
) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    placeholderData: keepPreviousData,
    select,
  })
}