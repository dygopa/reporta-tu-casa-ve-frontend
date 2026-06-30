const NATIONAL_ID_WITH_PREFIX = /^[VEJPG]-?\d{6,9}$/i
const PHONE_NORMALIZED = /^0(4\d{2}|2\d{2})\d{7}$/

export type CitizenIdentifierKind = 'nationalId' | 'phone'

/** Keeps only digits (max 9) for cédula input fields. */
export function stripNationalIdDigits(value: string): string {
  return value.replace(/\D/g, '').slice(0, 9)
}

/** Keeps digits and leading + for phone input fields. */
export function stripPhoneDigits(value: string): string {
  const trimmed = value.trim()
  if (trimmed.startsWith('+')) {
    return `+${trimmed.slice(1).replace(/\D/g, '').slice(0, 12)}`
  }
  return trimmed.replace(/\D/g, '').slice(0, 11)
}

export function normalizeNationalId(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (/^\d{6,9}$/.test(digits)) {
    return `V-${digits}`
  }

  const trimmed = value.trim().toUpperCase().replace(/\s/g, '')
  const letterMatch = trimmed.match(/^([VEJPG])-?(\d{6,9})$/)
  if (letterMatch) {
    return `${letterMatch[1]}-${letterMatch[2]}`
  }

  return trimmed
}

export function normalizePhone(value: string): string {
  let digits = value.trim().replace(/\s/g, '').replace(/\D/g, '')

  if (digits.startsWith('58') && digits.length >= 12) {
    digits = digits.slice(2)
  }

  if (digits.length === 10 && /^[24]/.test(digits)) {
    digits = `0${digits}`
  }

  if (digits.length === 11 && digits.startsWith('0')) {
    return digits
  }

  return digits
}

export function isPhoneIdentifier(value: string): boolean {
  return PHONE_NORMALIZED.test(normalizePhone(value))
}

export function isNationalIdIdentifier(value: string): boolean {
  const trimmed = value.trim().replace(/\s/g, '')
  if (/^\d{6,9}$/.test(trimmed)) {
    return true
  }
  return NATIONAL_ID_WITH_PREFIX.test(trimmed)
}

export function detectIdentifierKind(value: string): CitizenIdentifierKind | null {
  const trimmed = value.trim()
  if (!trimmed) return null

  if (isPhoneIdentifier(trimmed)) {
    return 'phone'
  }

  if (isNationalIdIdentifier(trimmed)) {
    return 'nationalId'
  }

  return null
}

export function isValidIdentifier(value: string): boolean {
  return detectIdentifierKind(value) !== null
}

/** Normalizes identifier before API calls (login identify / register). */
export function normalizeIdentifierForApi(value: string): string {
  const trimmed = value.trim()
  const kind = detectIdentifierKind(trimmed)
  if (kind === 'phone') {
    return normalizePhone(trimmed)
  }
  if (kind === 'nationalId') {
    return normalizeNationalId(trimmed)
  }
  return trimmed
}

export function phoneSearchVariants(phone: string): string[] {
  const normalized = normalizePhone(phone)
  const variants = new Set<string>([normalized])

  if (normalized.startsWith('0') && normalized.length === 11) {
    variants.add(normalized.slice(1))
  }

  if (normalized.length === 10 && /^[24]/.test(normalized)) {
    variants.add(`0${normalized}`)
  }

  return [...variants]
}
