export const CARACAS_CENTER = {
  latitude: 10.4806,
  longitude: -66.9036,
} as const

export const MIN_DAMAGE_IMAGES = 2
export const MIN_RESIDENCY_PROOF_IMAGES = 1
export const MIN_TOTAL_EVIDENCE_IMAGES = MIN_DAMAGE_IMAGES + MIN_RESIDENCY_PROOF_IMAGES
export const MAX_EVIDENCE_IMAGES = 6

export const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const
