import { apiRequest } from '../../../../shared/api/client'
import type {
  AdminAuditorSummary,
  AdminDashboardStats,
  AdminLoginPayload,
  AdminMapPoint,
  AuthSessionResponse,
  CreateAuditorPayload,
} from '../../../../shared/types/platform'

export async function loginAdmin(payload: AdminLoginPayload): Promise<AuthSessionResponse> {
  return apiRequest<AuthSessionResponse>('/auth/admin/login', {
    method: 'POST',
    body: payload,
  })
}

export async function fetchAdminDashboardStats(token: string): Promise<AdminDashboardStats> {
  return apiRequest<AdminDashboardStats>('/admin/dashboard-stats', {
    method: 'GET',
    token,
  })
}

export async function fetchAdminMapData(token: string): Promise<AdminMapPoint[]> {
  return apiRequest<AdminMapPoint[]>('/admin/map-data', {
    method: 'GET',
    token,
  })
}

export async function fetchAdminAuditors(token: string): Promise<AdminAuditorSummary[]> {
  return apiRequest<AdminAuditorSummary[]>('/admin/auditors', {
    method: 'GET',
    token,
  })
}

export async function createAdminAuditor(
  token: string,
  payload: CreateAuditorPayload,
): Promise<AdminAuditorSummary> {
  return apiRequest<AdminAuditorSummary>('/admin/auditors', {
    method: 'POST',
    token,
    body: payload,
  })
}

export async function toggleAdminAuditor(
  token: string,
  auditorId: string,
): Promise<AdminAuditorSummary> {
  return apiRequest<AdminAuditorSummary>(`/admin/auditors/${auditorId}/toggle`, {
    method: 'PATCH',
    token,
  })
}
