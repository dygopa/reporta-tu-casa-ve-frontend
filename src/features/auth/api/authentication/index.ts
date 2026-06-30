import { apiRequest } from '../../../../shared/api/client'
import type {
  AuthSessionResponse,
  CitizenAuthPayload,
  CitizenIdentifyPayload,
  AuditorLoginPayload,
} from '../../../../shared/types/platform'

export async function identifyCitizen(
  payload: CitizenIdentifyPayload,
): Promise<AuthSessionResponse> {
  return apiRequest<AuthSessionResponse>('/auth/citizen/identify', {
    method: 'POST',
    body: payload,
  })
}

export async function createCitizenSession(
  payload: CitizenAuthPayload,
): Promise<AuthSessionResponse> {
  return apiRequest<AuthSessionResponse>('/auth/citizen/session', {
    method: 'POST',
    body: payload,
  })
}

export async function loginAuditor(
  payload: AuditorLoginPayload,
): Promise<AuthSessionResponse> {
  return apiRequest<AuthSessionResponse>('/auth/auditor/login', {
    method: 'POST',
    body: payload,
  })
}
