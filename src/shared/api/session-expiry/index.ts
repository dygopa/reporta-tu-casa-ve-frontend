import type { UserRole } from '../../types/platform'

export type SessionRole = Extract<UserRole, 'CITIZEN' | 'AUDITOR' | 'ADMIN'>

export interface SessionExpiredDetail {
  role: SessionRole
}

type SessionExpiredListener = (detail: SessionExpiredDetail) => void

const AUTH_EXEMPT_PATHS = [
  '/auth/citizen/identify',
  '/auth/citizen/session',
  '/auth/auditor/login',
  '/auth/admin/login',
] as const

let listener: SessionExpiredListener | null = null
let handlingExpiry = false

export function registerSessionExpiredListener(next: SessionExpiredListener): () => void {
  listener = next
  return () => {
    if (listener === next) listener = null
  }
}

export function isAuthExemptPath(path: string): boolean {
  return AUTH_EXEMPT_PATHS.some((exempt) => path.startsWith(exempt))
}

export function notifySessionExpired(role: SessionRole): void {
  if (handlingExpiry) return
  handlingExpiry = true
  listener?.({ role })
  queueMicrotask(() => {
    handlingExpiry = false
  })
}

export function resetSessionExpiryGuard(): void {
  handlingExpiry = false
}
