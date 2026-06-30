import { Building2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'

interface AdminTotalPropertiesHeroProps {
  total: number | undefined
  isLoading: boolean
}

export function AdminTotalPropertiesHero({ total, isLoading }: AdminTotalPropertiesHeroProps) {
  const { t } = useTranslation()

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm md:p-10"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            {t('admin.metrics.totalLoadedTitle')}
          </p>
          <p className="mt-2 text-5xl font-medium tabular-nums text-slate-900 md:text-6xl">
            {isLoading ? '—' : (total ?? 0).toLocaleString()}
          </p>
          <p className="mt-3 max-w-xl text-sm text-slate-600">{t('admin.metrics.totalLoadedSubtitle')}</p>
        </div>
        <div className="inline-flex size-16 items-center justify-center rounded-lg bg-app-forest/10 text-app-forest">
          <Building2 className="size-8" />
        </div>
      </div>
    </motion.section>
  )
}
