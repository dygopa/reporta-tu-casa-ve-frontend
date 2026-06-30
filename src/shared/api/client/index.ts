import {
  clearAuditorToken,
  clearCitizenToken,
  clearAdminToken,
  getAuditorToken,
  getCitizenToken,
  getAdminToken,
} from '../../utils/auth-storage'
import type { ApiErrorBody } from '../../types/platform'
import {
  isAuthExemptPath,
  notifySessionExpired,
} from '../session-expiry'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

export class ApiClientError extends Error {
  readonly statusCode: number
  readonly code?: string

  constructor(message: string, statusCode: number, code?: string) {
    super(message)
    this.name = 'ApiClientError'
    this.statusCode = statusCode
    this.code = code
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  token?: string | null
}

function resolveSessionRole(token: string | null | undefined): 'CITIZEN' | 'AUDITOR' | 'ADMIN' | null {
  if (!token) return null
  if (token === getCitizenToken()) return 'CITIZEN'
  if (token === getAuditorToken()) return 'AUDITOR'
  if (token === getAdminToken()) return 'ADMIN'
  return null
}

function handleUnauthorized(path: string, token: string | null | undefined): void {
  if (isAuthExemptPath(path) || !token) return

  const role = resolveSessionRole(token)
  if (role === 'CITIZEN') clearCitizenToken()
  if (role === 'AUDITOR') clearAuditorToken()
  if (role === 'ADMIN') clearAdminToken()
  if (role) notifySessionExpired(role)
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.token) {
    headers.set('Authorization', `Bearer ${options.token}`)
  }

  let body: BodyInit | undefined
  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json')
    body = JSON.stringify(options.body)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body,
  })

  if (!response.ok) {
    let message = 'Request failed. Check your connection and try again.'
    let code: string | undefined

    try {
      const errorBody = (await response.json()) as ApiErrorBody & { code?: string }
      code = errorBody.code
      if (Array.isArray(errorBody.message)) {
        message = errorBody.message.join(', ')
      } else if (typeof errorBody.message === 'string') {
        message = errorBody.message
      }
    } catch {
      // Keep generic message for non-JSON responses.
    }

    if (response.status === 401) {
      handleUnauthorized(path, options.token)
    }

    throw new ApiClientError(message, response.status, code)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}
