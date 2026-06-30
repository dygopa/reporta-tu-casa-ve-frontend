import { apiRequest } from '../../../../shared/api/client'
import type {
  AuditorProfileResponse,
  UpdateAuditorProfilePayload,
} from '../../../../shared/types/platform'

export async function getAuditorProfile(
  token: string,
): Promise<AuditorProfileResponse> {
  return apiRequest<AuditorProfileResponse>('/auth/auditor/profile', {
    method: 'GET',
    token,
  })
}

export async function updateAuditorProfile(
  token: string,
  payload: UpdateAuditorProfilePayload,
): Promise<AuditorProfileResponse> {
  return apiRequest<AuditorProfileResponse>('/auth/auditor/profile', {
    method: 'PATCH',
    token,
    body: payload,
  })
}
