import { configureStore } from '@reduxjs/toolkit'
import cartReducer, { STORAGE_KEY } from './cartSlice'
import authReducer, { AUTH_STORAGE_KEY } from './authSlice'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
})

store.subscribe(() => {
  try {
    const { cart, auth } = store.getState()

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))

    if (auth.user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth.user))
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  } catch {
    // 
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch