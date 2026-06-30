import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { loginAuditor } from '../../api/authentication'
import {
  clearAuditorToken,
  getAuditorToken,
  setAuditorToken,
} from '../../../../shared/utils/auth-storage'
import { isSessionActive } from '../../../../shared/utils/jwt-session'
import type { AuthSessionResponse, AuditorLoginPayload } from '../../../../shared/types/platform'
import { getAuditorProfile, updateAuditorProfile } from '../../../auditor/api/profile'
import type { UpdateAuditorProfilePayload } from '../../../../shared/types/platform'

export function useAuditorAuth() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const token = getAuditorToken()
  const isAuthenticated = isSessionActive(token, 'AUDITOR')

  const loginMutation = useMutation({
    mutationFn: (payload: AuditorLoginPayload) => loginAuditor(payload),
    onSuccess: (session: AuthSessionResponse) => {
      setAuditorToken(session.accessToken)
      navigate('/auditor/dashboard')
    },
  })

  const profileQuery = useQuery({
    queryKey: ['auditor-profile', token],
    queryFn: () => getAuditorProfile(token!),
    enabled: Boolean(token),
  })

  const updateProfileMutation = useMutation({
    mutationFn: (payload: UpdateAuditorProfilePayload) =>
      updateAuditorProfile(token!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auditor-profile'] })
    },
  })

  const logout = () => {
    clearAuditorToken()
    queryClient.clear()
    navigate('/auditor/console')
  }

  return {
    token,
    isAuthenticated,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error?.message ?? null,
    profile: profileQuery.data,
    isProfileLoading: profileQuery.isLoading,
    updateProfile: updateProfileMutation.mutate,
    isUpdatingProfile: updateProfileMutation.isPending,
    logout,
  }
}
