import { useAuth } from './useAuth'

export function useRequiredUser() {
  const { user } = useAuth()

  if (!user) {
    throw new Error('useRequiredUser باید داخل RequireAuth استفاده شود')
  }

  return user
}