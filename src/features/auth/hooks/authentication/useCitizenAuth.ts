import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { ApiClientError } from '../../../../shared/api/client'
import { createCitizenSession, identifyCitizen } from '../../api/authentication'
import {
  clearCitizenToken,
  getCitizenToken,
  setCitizenToken,
} from '../../../../shared/utils/auth-storage'
import type { AuthSessionResponse, CitizenAuthPayload } from '../../../../shared/types/platform'
import { sanitizeTextInput } from '../../../../shared/utils/sanitize-text'
import {
  normalizeIdentifierForApi,
  normalizeNationalId,
  normalizePhone,
} from '../../../../shared/utils/citizen-identifier'
import { isSessionActive } from '../../../../shared/utils/jwt-session'

function persistSession(session: AuthSessionResponse, navigate: ReturnType<typeof useNavigate>) {
  setCitizenToken(session.accessToken)
  navigate('/citizen/dashboard')
}

export function useCitizenAuth() {
  const navigate = useNavigate()
  const token = getCitizenToken()
  const isAuthenticated = isSessionActive(token, 'CITIZEN')

  const identifyMutation = useMutation({
    mutationFn: (identifier: string) =>
      identifyCitizen({
        identifier: normalizeIdentifierForApi(
          sanitizeTextInput(identifier, 20),
        ),
      }),
    onSuccess: (session: AuthSessionResponse) => {
      persistSession(session, navigate)
    },
  })

  const registerMutation = useMutation({
    mutationFn: (payload: CitizenAuthPayload) =>
      createCitizenSession({
        fullName: sanitizeTextInput(payload.fullName, 120),
        nationalId: normalizeNationalId(sanitizeTextInput(payload.nationalId, 15)),
        phone: normalizePhone(sanitizeTextInput(payload.phone, 20)),
      }),
    onSuccess: (session: AuthSessionResponse) => {
      persistSession(session, navigate)
    },
  })

  const logout = () => {
    clearCitizenToken()
    navigate('/citizen/login')
  }

  const identifyError =
    identifyMutation.error instanceof ApiClientError &&
    identifyMutation.error.code === 'CITIZEN_NOT_FOUND'
      ? null
      : identifyMutation.error?.message ?? null

  const isCitizenNotFound =
    identifyMutation.error instanceof ApiClientError &&
    identifyMutation.error.statusCode === 404 &&
    identifyMutation.error.code === 'CITIZEN_NOT_FOUND'

  return {
    token,
    isAuthenticated,
    identifyCitizen: identifyMutation.mutate,
    isIdentifying: identifyMutation.isPending,
    identifyError,
    isCitizenNotFound,
    resetIdentify: identifyMutation.reset,
    registerCitizen: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error?.message ?? null,
    login: registerMutation.mutate,
    isLoggingIn: registerMutation.isPending,
    loginError: registerMutation.error?.message ?? null,
    logout,
  }
}
