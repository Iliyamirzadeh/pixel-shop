import { createContext } from 'react'
import type { User } from '../schemas/auth'

export type AuthContextValue = {
  user: User | null
  login: (user: User) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)