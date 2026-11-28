import { skipToken, useQuery } from '@tanstack/react-query'
import { getOrder } from '../api/orders'
import type { ApiError } from '../api/client'
import type { Order } from '../schemas/order'

export function useOrder(id: string | undefined) {
  return useQuery<Order, ApiError>({
    queryKey: ['order', id],
    queryFn: id ? () => getOrder(id) : skipToken,
    retry: (failureCount, error) => error.status !== 404 && failureCount < 1,
  })
}