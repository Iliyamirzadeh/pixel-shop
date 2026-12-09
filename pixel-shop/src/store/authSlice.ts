import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { userSchema } from '../schemas/auth'
import type { User } from '../schemas/auth'

export const AUTH_STORAGE_KEY = 'pixel-shop-user'

type AuthState = {
  user: User | null
}

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null

    const result = userSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data : null
  } catch {
    return null
  }
}

const initialState: AuthState = {
  user: loadUser(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<User>) {
      state.user = action.payload
    },
    logout(state) {
      state.user = null
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer

// selectorها
type StateWithAuth = { auth: AuthState }

export const selectUser = (state: StateWithAuth) => state.auth.user