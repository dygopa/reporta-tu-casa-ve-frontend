import type { DamageLevel, PropertyStatus } from '../../types/platform'

/** Marker colors aligned with StatusBadge pill palette. */
export function damageMarkerColor(level: DamageLevel): { fill: string; stroke: string } {
  switch (level) {
    case 'TOTAL_LOSS':
      return { fill: '#ef4444', stroke: '#b91c1c' }
    case 'SEVERE_STRUCTURAL':
      return { fill: '#fbbf24', stroke: '#d97706' }
    default:
      return { fill: '#10b981', stroke: '#047857' }
  }
}

export function statusMarkerColor(status: PropertyStatus): { fill: string; stroke: string } {
  switch (status) {
    case 'VERIFIED_GENUINE':
      return { fill: '#10b981', stroke: '#047857' }
    case 'REJECTED_FRAUD':
      return { fill: '#ef4444', stroke: '#b91c1c' }
    case 'ASSIGNED_TO_INSPECTOR':
      return { fill: '#fbbf24', stroke: '#d97706' }
    default:
      return { fill: '#94a3b8', stroke: '#64748b' }
  }
}

export function damageMarkerRadius(level: DamageLevel): number {
  switch (level) {
    case 'TOTAL_LOSS':
      return 12
    case 'SEVERE_STRUCTURAL':
      return 10
    default:
      return 8
  }
}
