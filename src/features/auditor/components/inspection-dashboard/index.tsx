import { useEffect, useMemo, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'
import { SafeText } from '../../../../shared/components/safe-text'
import { StatusBadge } from '../../../../shared/components/ui/status-badge'
import type { PropertyResponse } from '../../../../shared/types/platform'
import { useAuditQueue } from '../../hooks/inspection/useAuditQueue'
import { useAuditorAnalytics } from '../../hooks/inspection/useAuditorAnalytics'
import { AuditorMetricsPanel } from '../auditor-metrics-panel'
import { AuditorPropertyMap } from '../auditor-property-map'
import { AuditorZoneChart } from '../auditor-zone-chart'
import { PropertyEvaluationPanel } from '../property-evaluation-panel'

export function InspectionDashboard() {
  const { t } = useTranslation()
  const { data, isLoading, isError, refetch } = useAuditQueue()
  const analyticsQuery = useAuditorAnalytics()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedProperty = useMemo(
    () => data?.find((property) => property.id === selectedId) ?? null,
    [data, selectedId],
  )

  useEffect(() => {
    if (selectedId && data && !data.some((property) => property.id === selectedId)) {
      setSelectedId(null)
    }
  }, [data, selectedId])

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-lg bg-app-forest p-6 text-white">
        <h1 className="text-3xl font-medium">{t('auditor.dashboard.title')}</h1>
        <p className="mt-1 text-white/70">{t('auditor.dashboard.subtitle')}</p>
      </div>

      <AuditorMetricsPanel
        analytics={analyticsQuery.data}
        isLoading={analyticsQuery.isLoading}
      />

      <AuditorZoneChart
        zones={analyticsQuery.data?.zoneImpact}
        isLoading={analyticsQuery.isLoading}
      />

      <section className="flex flex-col gap-4">
        {isLoading ? (
          <div className="flex min-h-40 items-center justify-center">
            <Loader2 className="size-8 animate-spin text-app-muted" />
          </div>
        ) : isError ? (
          <button
            type="button"
            onClick={() => refetch()}
            className="min-h-12 rounded-lg border border-app-border bg-app-surface px-4 py-3 font-semibold"
          >
            {t('common.retry')}
          </button>
        ) : (
          <div className="overflow-auto rounded-lg border border-app-border bg-app-surface">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="sticky top-0 bg-app-input">
                <tr className="border-b border-app-border text-app-muted">
                  <th className="px-4 py-3">{t('common.address')}</th>
                  <th className="px-4 py-3">{t('common.owner')}</th>
                  <th className="px-4 py-3">{t('common.status')}</th>
                  <th className="px-4 py-3">{t('common.action')}</th>
                </tr>
              </thead>
              <tbody>
                {data?.map((property: PropertyResponse) => (
                  <tr
                    key={property.id}
                    className={`border-b border-app-border/60 hover:bg-app-bg/50 ${
                      selectedId === property.id ? 'bg-app-focus-soft/40' : ''
                    }`}
                  >
                    <td className="px-4 py-3 text-app-text">
                      <SafeText value={property.writtenAddress} maxLength={500} />
                    </td>
                    <td className="px-4 py-3">
                      <SafeText value={property.ownerName} maxLength={120} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={property.status} />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(property.id)}
                        className="min-h-10 rounded-lg border border-app-border bg-white px-3 py-2 font-semibold hover:border-app-forest"
                      >
                        {t('common.evaluate')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!selectedId ? (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="rounded-lg border border-dashed border-app-border bg-app-bg px-6 py-12 text-center"
            >
              <p className="text-sm font-medium text-app-text">{t('auditor.evaluation.selectProperty')}</p>
              <p className="mt-2 text-xs text-app-muted">{t('auditor.map.emptyHint')}</p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AuditorPropertyMap property={selectedProperty} />
        <PropertyEvaluationPanel propertyId={selectedId} onClose={() => setSelectedId(null)} />
      </section>
    </div>
  )
}
