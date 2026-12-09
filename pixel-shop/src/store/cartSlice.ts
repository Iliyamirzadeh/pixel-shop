import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { cartSchema } from '../schemas/cart'
import type { CartItem } from '../schemas/cart'
import type { Product } from '../schemas/product'
import type { RootState } from './store'

export const STORAGE_KEY = 'pixel-shop-cart'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const result = cartSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data : []
  } catch {
    return []
  }
}

const initialState: CartItem[] = loadCart()

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Product>) {
      const existing = state.find((item) => item.id === action.payload.id)

      if (existing) {
        existing.quantity = Math.min(existing.quantity + 1, existing.stock)
        return
      }

      const { id, title, brand, category, price, accent, stock } = action.payload
      state.push({ id, title, brand, category, price, accent, stock, quantity: 1 })
    },

    increaseItem(state, action: PayloadAction<number>) {
      const item = state.find((i) => i.id === action.payload)
      if (item) item.quantity = Math.min(item.quantity + 1, item.stock)
    },

    decreaseItem(state, action: PayloadAction<number>) {
      const item = state.find((i) => i.id === action.payload)
      if (!item) return

      if (item.quantity <= 1) {
        return state.filter((i) => i.id !== action.payload)
      }
      item.quantity -= 1
    },

    removeItem(state, action: PayloadAction<number>) {
      return state.filter((i) => i.id !== action.payload)
    },

    clearCart() {
      return []
    },
  },
})

export const { addItem, increaseItem, decreaseItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer

export const selectCartItems = (state: RootState) => state.cart

export const selectCartCount = (state: RootState) =>
  state.cart.reduce((sum, item) => sum + item.quantity, 0)

export const selectCartTotal = (state: RootState) =>
  state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)