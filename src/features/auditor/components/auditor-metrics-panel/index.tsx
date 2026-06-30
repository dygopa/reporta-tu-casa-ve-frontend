import { AlertTriangle, ClipboardList } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import type { AuditorAnalytics } from '../../../../shared/types/platform'

interface AuditorMetricsPanelProps {
  analytics: AuditorAnalytics | undefined
  isLoading: boolean
}

export function AuditorMetricsPanel({ analytics, isLoading }: AuditorMetricsPanelProps) {
  const { t } = useTranslation()

  const cards = [
    {
      key: 'pending',
      label: t('auditor.metrics.pending'),
      value: analytics?.pendingCount ?? 0,
      icon: ClipboardList,
    },
    {
      key: 'fraud',
      label: t('auditor.metrics.fraudRejected'),
      value: analytics?.fraudRejectedCount ?? 0,
      icon: AlertTriangle,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.article
            key={card.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-600">{card.label}</p>
                <p className="mt-2 text-4xl font-medium tabular-nums text-slate-800">
                  {isLoading ? '—' : card.value.toLocaleString()}
                </p>
              </div>
              <Icon className="size-7 text-app-forest" />
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}
