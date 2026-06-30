export type SessionRole = 'CITIZEN' | 'AUDITOR' | 'ADMIN'

interface JwtPayload {
  sub?: string
  role?: SessionRole
  exp?: number
}

function decodeBase64Url(value: string): string {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4))
  return atob(`${normalized}${padding}`)
}

export function parseJwtPayload(token: string): JwtPayload | null {
  const segments = token.split('.')
  if (segments.length !== 3) return null

  try {
    const payload = JSON.parse(decodeBase64Url(segments[1])) as JwtPayload
    return payload
  } catch {
    return null
  }
}

export function isSessionActive(
  token: string | null,
  expectedRole?: SessionRole,
): boolean {
  if (!token) return false

  const payload = parseJwtPayload(token)
  if (!payload?.exp || !payload.sub) return false
  if (payload.exp * 1000 <= Date.now()) return false
  if (expectedRole && payload.role !== expectedRole) return false

  return true
}

export function getSessionExpiryMs(token: string | null): number | null {
  if (!token) return null
  const payload = parseJwtPayload(token)
  return payload?.exp ? payload.exp * 1000 : null
}
