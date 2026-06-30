import { useTranslation } from 'react-i18next'
import type { PropertyStatus } from '../../../types/platform'

const STATUS_DOT_CLASS: Record<PropertyStatus, string> = {
  UNDER_REVIEW: 'bg-slate-400',
  ASSIGNED_TO_INSPECTOR: 'bg-amber-400',
  VERIFIED_GENUINE: 'bg-emerald-500',
  REJECTED_FRAUD: 'bg-red-500',
}

interface StatusBadgeProps {
  status: PropertyStatus
  className?: string
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const { t } = useTranslation()

  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-800 ${className}`}
    >
      <span
        className={`size-2 shrink-0 rounded-full ${STATUS_DOT_CLASS[status]}`}
        aria-hidden
      />
      {t(`propertyStatus.${status}`)}
    </span>
  )
}

export function isPropertyEditable(status: PropertyStatus): boolean {
  return status === 'UNDER_REVIEW'
}
