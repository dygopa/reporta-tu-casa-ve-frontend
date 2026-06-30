import { Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FadeSlideIn } from '../../../../shared/components/ui/fade-slide-in'
import { useAdminDashboardStats, useAdminAuditors, useAdminMapData } from '../../hooks/useAdminDashboard'
import { AdminTotalPropertiesHero } from '../admin-total-properties-hero'
import { AdminMetricsCards } from '../admin-metrics-cards'
import { AdminDamageMap } from '../admin-damage-map'
import { AuditorsTable } from '../auditors-table'

export function AdminDashboard() {
  const { t } = useTranslation()
  const statsQuery = useAdminDashboardStats()
  const mapQuery = useAdminMapData()
  const auditors = useAdminAuditors()

  const isInitialLoading = statsQuery.isLoading && !statsQuery.data

  return (
    <FadeSlideIn className="flex flex-col gap-8 px-5 py-6 md:px-10 md:py-8">
      <header className="rounded-lg bg-app-forest p-6 text-white shadow-lg md:p-8">
        <h1 className="text-3xl font-medium">{t('admin.dashboard.title')}</h1>
        <p className="mt-2 text-sm text-white/70">{t('admin.dashboard.subtitle')}</p>
      </header>

      {isInitialLoading ? (
        <div className="flex min-h-48 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-app-muted" />
        </div>
      ) : statsQuery.isError ? (
        <button
          type="button"
          onClick={() => statsQuery.refetch()}
          className="min-h-12 rounded-lg border border-app-border bg-app-surface px-4 py-3 font-semibold"
        >
          {t('common.retryLoad')}
        </button>
      ) : (
        <>
          <AdminTotalPropertiesHero
            total={statsQuery.data?.totalProperties}
            isLoading={statsQuery.isFetching}
          />
          <AdminMetricsCards stats={statsQuery.data} isLoading={statsQuery.isFetching} />

          {statsQuery.data ? (
            <section className="rounded-lg border border-app-border bg-app-surface p-6">
              <h2 className="text-lg font-medium text-app-text">{t('admin.metrics.damageBreakdown')}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {(['TOTAL_LOSS', 'SEVERE_STRUCTURAL', 'LIGHT_DAMAGE'] as const).map((level) => (
                  <li
                    key={level}
                    className="rounded-lg border border-app-border bg-app-bg px-4 py-3"
                  >
                    <p className="text-xs font-medium uppercase text-app-muted">
                      {t(`property.damageLevel.${level}`)}
                    </p>
                    <p className="mt-1 text-2xl font-medium tabular-nums text-app-text">
                      {statsQuery.data.damageBreakdown[level]?.toLocaleString() ?? 0}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <AuditorsTable
            auditors={auditors.auditors}
            isLoading={auditors.isLoading}
            isError={auditors.isError}
            onRetry={() => auditors.refetch()}
            onCreate={auditors.createAuditor}
            isCreating={auditors.isCreating}
            createError={auditors.createError}
            onToggle={auditors.toggleAuditor}
            isToggling={auditors.isToggling}
          />

          <AdminDamageMap
            points={mapQuery.data}
            isLoading={mapQuery.isLoading}
            isError={mapQuery.isError}
            onRetry={() => mapQuery.refetch()}
          />
        </>
      )}
    </FadeSlideIn>
  )
}
