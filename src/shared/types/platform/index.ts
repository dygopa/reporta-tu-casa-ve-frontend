export type UserRole = 'CITIZEN' | 'AUDITOR' | 'ADMIN'

export type AuditorRole =
  | 'ONG'
  | 'CIVIL_PROTECTION'
  | 'PRIVATE_BUILDER'
  | 'INDEPENDENT_ENGINEER'

export type PropertyStatus =
  | 'UNDER_REVIEW'
  | 'ASSIGNED_TO_INSPECTOR'
  | 'VERIFIED_GENUINE'
  | 'REJECTED_FRAUD'

export type EvaluationDecision = 'VERIFIED_GENUINE' | 'REJECTED_FRAUD'

export type DamageLevel =
  | 'TOTAL_LOSS'
  | 'SEVERE_STRUCTURAL'
  | 'LIGHT_DAMAGE'

export interface GeoCoordinates {
  latitude: number
  longitude: number
}

export interface CitizenAuthPayload {
  fullName: string
  nationalId: string
  phone: string
}

/** @deprecated Use CitizenAuthPayload */
export type CitizenLoginPayload = CitizenAuthPayload

export interface AuditorLoginPayload {
  email: string
  password: string
}

export interface AuthSessionResponse {
  accessToken: string
  expiresIn: number
  role: UserRole
  userId: string
  nationalId?: string
  fullName?: string | null
  phone?: string
  phoneNumber?: string
  email?: string
  organizationName?: string
  auditorRole?: AuditorRole
}

export interface RegisterPropertyFormFields {
  ownerName: string
  writtenAddress: string
  buildingDetails: string
  latitude: number
  longitude: number
  damageLevel: DamageLevel
  fullName?: string
}

export interface PropertyCitizenContact {
  fullName: string
  phone: string
}

export interface PropertyResponse {
  id: string
  citizenId: string
  ownerName: string
  writtenAddress: string
  buildingDetails: string
  latitude: number
  longitude: number
  damageLevel: DamageLevel
  status: PropertyStatus
  evidenceUrls: string[]
  inspectionNotes: string | null
  verifiedById: string | null
  citizenContact?: PropertyCitizenContact
  message?: string
}

export interface EvaluatePropertyPayload {
  decision: EvaluationDecision
  inspectionNotes: string
}

export interface UpdateAuditorProfilePayload {
  organizationName: string
  auditorRole: AuditorRole
  fullName?: string
}

export interface AuditorProfileResponse {
  id: string
  email: string
  organizationName: string
  auditorRole: AuditorRole
  fullName: string | null
}

export interface AdminLoginPayload {
  email: string
  password: string
}

export interface AdminDashboardStats {
  totalProperties: number
  activeAuditors: number
  inactiveAuditors: number
  criticalAlerts: number
  damageBreakdown: Record<DamageLevel, number>
}

export interface AdminMapPoint {
  id: string
  latitude: number
  longitude: number
  damageLevel: DamageLevel
  status: PropertyStatus
}

export interface AuditorZoneImpact {
  zone: string
  total: number
  damageBreakdown: Record<DamageLevel, number>
}

export interface AuditorAnalytics {
  pendingCount: number
  fraudRejectedCount: number
  zoneImpact: AuditorZoneImpact[]
}

export interface AdminAuditorSummary {
  id: string
  email: string
  fullName: string | null
  organizationName: string
  auditorRole: AuditorRole
  isActive: boolean
  createdAt: string
}

export interface CreateAuditorPayload {
  fullName: string
  email: string
  temporaryPassword: string
  organizationName?: string
}

export interface ApiErrorBody {
  statusCode: number
  message: string | string[]
  error: string
  code?: string
}

export interface CitizenIdentifyPayload {
  identifier: string
}
