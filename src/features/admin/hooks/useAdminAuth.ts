import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../api/admin'
import {
  clearAdminToken,
  getAdminToken,
  setAdminToken,
} from '../../../shared/utils/auth-storage'
import type { AdminLoginPayload, AuthSessionResponse } from '../../../shared/types/platform'
import { isSessionActive } from '../../../shared/utils/jwt-session'

export function useAdminAuth() {
  const navigate = useNavigate()
  const token = getAdminToken()
  const isAuthenticated = isSessionActive(token, 'ADMIN')

  const loginMutation = useMutation({
    mutationFn: (payload: AdminLoginPayload) => loginAdmin(payload),
    onSuccess: (session: AuthSessionResponse) => {
      setAdminToken(session.accessToken)
      navigate('/admin/dashboard')
    },
  })

  const logout = () => {
    clearAdminToken()
    navigate('/admin/login')
  }

  return {
    token,
    isAuthenticated,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error?.message ?? null,
    logout,
  }
}
