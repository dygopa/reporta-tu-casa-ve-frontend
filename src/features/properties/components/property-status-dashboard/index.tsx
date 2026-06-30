import { Link } from 'react-router-dom'
import { Loader2, PlusCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SafeText } from '../../../../shared/components/safe-text'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { StatusBadge } from '../../../../shared/components/ui/status-badge'
import { useCitizenProperties } from '../../hooks/properties/useCitizenProperties'

export function PropertyStatusDashboard() {
  const { t } = useTranslation()
  const { data, isLoading, isError, refetch, isFetching } = useCitizenProperties()

  return (
    <div className="flex flex-col gap-6 px-5 py-6 md:px-10 md:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-medium text-app-text">{t('property.dashboard.title')}</h1>
          <p className="mt-2 text-app-muted">{t('property.dashboard.subtitle')}</p>
        </div>
        <Link to="/citizen/register" className="shrink-0">
          <PrimaryButton>
            <PlusCircle className="size-5" />
            {t('property.dashboard.newProperty')}
          </PrimaryButton>
        </Link>
      </div>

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
          {t('common.retryLoad')}
        </button>
      ) : !data?.length ? (
        <div className="rounded-lg border border-dashed border-app-border bg-app-surface px-6 py-12 text-center text-app-muted">
          {t('property.dashboard.empty')}
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {data.map((property) => (
            <li key={property.id}>
              <Link
                to={`/citizen/properties/${property.id}`}
                className="block rounded-lg border border-app-border bg-app-surface p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <SafeText as="h2" value={property.writtenAddress} className="text-lg font-semibold text-app-text" />
                      <p className="text-sm text-app-muted">
                        {t('common.buildingDetail')}: <SafeText value={property.buildingDetails} maxLength={200} />
                      </p>
                      <p className="text-sm text-app-muted">
                        {t('common.owner')}: <SafeText value={property.ownerName} maxLength={120} />
                      </p>
                    </div>
                    <StatusBadge status={property.status} />
                  </div>
                  {property.inspectionNotes ? (
                    <p className="text-sm text-app-text">
                      {t('common.notes')}: <SafeText value={property.inspectionNotes} maxLength={2000} />
                    </p>
                  ) : null}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {isFetching && !isLoading ? (
        <p className="text-xs text-app-muted">{t('common.updating')}</p>
      ) : null}
    </div>
  )
}
