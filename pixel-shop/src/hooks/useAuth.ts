import { useAppDispatch, useAppSelector } from '../store/hooks'
import { login, logout, selectUser } from '../store/authSlice'
import type { User } from '../schemas/auth'

export function useAuth() {
  const user = useAppSelector(selectUser)
  const dispatch = useAppDispatch()

  return {
    user,
    login: (nextUser: User) => {
      dispatch(login(nextUser))
    },
    logout: () => {
      dispatch(logout())
    },
  }
}