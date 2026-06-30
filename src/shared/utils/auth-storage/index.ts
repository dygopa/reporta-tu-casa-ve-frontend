const CITIZEN_TOKEN_KEY = 'helpmyplace.citizen.token'
const AUDITOR_TOKEN_KEY = 'helpmyplace.auditor.token'
const ADMIN_TOKEN_KEY = 'helpmyplace.admin.token'

export function getCitizenToken(): string | null {
  return localStorage.getItem(CITIZEN_TOKEN_KEY)
}

export function setCitizenToken(token: string): void {
  localStorage.setItem(CITIZEN_TOKEN_KEY, token)
}

export function clearCitizenToken(): void {
  localStorage.removeItem(CITIZEN_TOKEN_KEY)
}

export function getAuditorToken(): string | null {
  return localStorage.getItem(AUDITOR_TOKEN_KEY)
}

export function setAuditorToken(token: string): void {
  localStorage.setItem(AUDITOR_TOKEN_KEY, token)
}

export function clearAuditorToken(): void {
  localStorage.removeItem(AUDITOR_TOKEN_KEY)
}

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY)
}

export function setAdminToken(token: string): void {
  localStorage.setItem(ADMIN_TOKEN_KEY, token)
}

export function clearAdminToken(): void {
  localStorage.removeItem(ADMIN_TOKEN_KEY)
}

export function clearAllTokens(): void {
  clearCitizenToken()
  clearAuditorToken()
  clearAdminToken()
}
