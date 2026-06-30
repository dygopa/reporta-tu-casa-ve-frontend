import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import type { AuditorZoneImpact, DamageLevel } from '../../../../shared/types/platform'
import { damageMarkerColor } from '../../../../shared/utils/map-marker-colors'

interface AuditorZoneChartProps {
  zones: AuditorZoneImpact[] | undefined
  isLoading: boolean
}

const DAMAGE_LEVELS: DamageLevel[] = ['TOTAL_LOSS', 'SEVERE_STRUCTURAL', 'LIGHT_DAMAGE']

export function AuditorZoneChart({ zones, isLoading }: AuditorZoneChartProps) {
  const { t } = useTranslation()

  const maxTotal = useMemo(
    () => Math.max(1, ...(zones?.map((zone) => zone.total) ?? [1])),
    [zones],
  )

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border border-app-border bg-app-surface p-6"
    >
      <header className="mb-5">
        <h2 className="text-lg font-semibold text-app-text">{t('auditor.metrics.zoneChartTitle')}</h2>
        <p className="mt-1 text-sm text-app-muted">{t('auditor.metrics.zoneChartSubtitle')}</p>
      </header>

      <ul className="flex flex-col gap-4">
        {isLoading ? (
          <li className="text-sm text-app-muted">{t('common.loading')}</li>
        ) : !zones?.length ? (
          <li className="text-sm text-app-muted">{t('auditor.metrics.zoneChartEmpty')}</li>
        ) : (
          zones.map((zone, index) => (
            <motion.li
              key={zone.zone}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.28 }}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-app-text">{zone.zone}</span>
                <span className="tabular-nums text-app-muted">{zone.total}</span>
              </div>
              <div
                className="flex h-3 overflow-hidden rounded-full bg-app-bg"
                style={{ width: `${Math.max(8, (zone.total / maxTotal) * 100)}%` }}
              >
                {DAMAGE_LEVELS.map((level) => {
                  const count = zone.damageBreakdown[level] ?? 0
                  if (count === 0) return null
                  const width = (count / zone.total) * 100
                  const colors = damageMarkerColor(level)
                  return (
                    <div
                      key={level}
                      title={`${t(`property.damageLevel.${level}`)}: ${count}`}
                      style={{
                        width: `${width}%`,
                        backgroundColor: colors.fill,
                      }}
                    />
                  )
                })}
              </div>
            </motion.li>
          ))
        )}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-4 text-xs text-app-muted">
        {DAMAGE_LEVELS.map((level) => {
          const colors = damageMarkerColor(level)
          return (
            <li key={level} className="inline-flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: colors.fill }}
              />
              {t(`property.damageLevel.${level}`)}
            </li>
          )
        })}
      </ul>
    </motion.section>
  )
}
