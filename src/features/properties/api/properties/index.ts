import { apiRequest, ApiClientError } from '../../../../shared/api/client'
import type { AuditorAnalytics, PropertyResponse } from '../../../../shared/types/platform'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export async function registerPropertyWithEvidence(
  token: string,
  formData: FormData,
): Promise<PropertyResponse> {
  const response = await fetch(`${API_BASE_URL}/citizen/properties`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })

  if (!response.ok) {
    let message = 'No se pudo registrar la propiedad. Intenta de nuevo.'
    try {
      const errorBody = (await response.json()) as {
        message?: string | string[]
      }
      if (Array.isArray(errorBody.message)) {
        message = errorBody.message.join(', ')
      } else if (errorBody.message) {
        message = errorBody.message
      }
    } catch {
      // Keep generic message.
    }
    throw new ApiClientError(message, response.status)
  }

  return (await response.json()) as PropertyResponse
}

export async function listCitizenProperties(
  token: string,
): Promise<PropertyResponse[]> {
  return apiRequest<PropertyResponse[]>('/citizen/properties', {
    method: 'GET',
    token,
  })
}

export async function listAuditQueue(token: string): Promise<PropertyResponse[]> {
  return apiRequest<PropertyResponse[]>('/auditor/properties/queue', {
    method: 'GET',
    token,
  })
}

export async function fetchAuditorAnalytics(token: string): Promise<AuditorAnalytics> {
  return apiRequest<AuditorAnalytics>('/auditor/properties/analytics', {
    method: 'GET',
    token,
  })
}

export async function getCitizenPropertyById(
  token: string,
  propertyId: string,
): Promise<PropertyResponse> {
  return apiRequest<PropertyResponse>(`/citizen/properties/${propertyId}`, {
    method: 'GET',
    token,
  })
}

export async function updateCitizenProperty(
  token: string,
  propertyId: string,
  payload: {
    ownerName: string
    writtenAddress: string
    buildingDetails: string
    latitude: number
    longitude: number
    damageLevel: PropertyResponse['damageLevel']
  },
): Promise<PropertyResponse> {
  return apiRequest<PropertyResponse>(`/citizen/properties/${propertyId}`, {
    method: 'PATCH',
    token,
    body: payload,
  })
}

export async function deleteCitizenProperty(
  token: string,
  propertyId: string,
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(`/citizen/properties/${propertyId}`, {
    method: 'DELETE',
    token,
  })
}

export async function getPropertyById(
  token: string,
  propertyId: string,
): Promise<PropertyResponse> {
  return apiRequest<PropertyResponse>(`/auditor/properties/${propertyId}`, {
    method: 'GET',
    token,
  })
}

export async function evaluateProperty(
  token: string,
  propertyId: string,
  payload: { decision: 'VERIFIED_GENUINE' | 'REJECTED_FRAUD'; inspectionNotes: string },
): Promise<PropertyResponse> {
  return apiRequest<PropertyResponse>(`/auditor/properties/${propertyId}/evaluate`, {
    method: 'PATCH',
    token,
    body: payload,
  })
}
