import { createContext } from 'react'
import type { CartItem } from '../schemas/cart'
import type { Product } from '../schemas/product'

export type CartContextValue = {
  items: CartItem[]
  totalCount: number
  totalPrice: number
  addItem: (product: Product) => void
  increaseItem: (id: number) => void
  decreaseItem: (id: number) => void
  removeItem: (id: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)