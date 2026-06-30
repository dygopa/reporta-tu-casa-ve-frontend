import { AlertTriangle, Building2, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import type { AdminDashboardStats } from '../../../../shared/types/platform'

interface AdminMetricsCardsProps {
  stats: AdminDashboardStats | undefined
  isLoading: boolean
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.08, duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function AdminMetricsCards({ stats, isLoading }: AdminMetricsCardsProps) {
  const { t } = useTranslation()

  const cards = [
    {
      key: 'properties',
      label: t('admin.metrics.registeredProperties'),
      value: stats?.totalProperties ?? 0,
      icon: Building2,
      accent: 'bg-app-forest text-white',
    },
    {
      key: 'auditors',
      label: t('admin.metrics.activeAuditors'),
      value: stats?.activeAuditors ?? 0,
      icon: Users,
      accent: 'bg-app-surface text-app-forest border border-app-border',
      hint: stats
        ? t('admin.metrics.inactiveHint', { count: stats.inactiveAuditors })
        : undefined,
    },
    {
      key: 'alerts',
      label: t('admin.metrics.criticalAlerts'),
      value: stats?.criticalAlerts ?? 0,
      icon: AlertTriangle,
      accent: 'bg-app-sand text-app-sand-text',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.article
            key={card.key}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className={`rounded-lg p-6 shadow-sm ${card.accent}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium opacity-80">{card.label}</p>
                <p className="mt-2 text-4xl font-medium tabular-nums">
                  {isLoading ? '—' : card.value.toLocaleString()}
                </p>
                {card.hint ? (
                  <p className="mt-2 text-xs opacity-70">{card.hint}</p>
                ) : null}
              </div>
              <Icon className="size-8 shrink-0 opacity-70" />
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}
