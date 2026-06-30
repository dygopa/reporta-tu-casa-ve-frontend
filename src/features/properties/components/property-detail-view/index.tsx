import { ArrowLeft, Loader2, Pencil, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { FadeSlideIn } from '../../../../shared/components/ui/fade-slide-in'
import { SEO } from '../../../../shared/components/seo'
import { EvidenceImageGallery } from '../../../../shared/components/ui/evidence-image-gallery'
import { SecondaryButton } from '../../../../shared/components/ui/secondary-button'
import { SafeText } from '../../../../shared/components/safe-text'
import { isPropertyEditable, StatusBadge } from '../../../../shared/components/ui/status-badge'
import {
  useCitizenPropertyDetail,
  useDeleteCitizenProperty,
} from '../../hooks/properties/useCitizenPropertyDetail'

export function PropertyDetailView() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: property, isLoading, isError, refetch } = useCitizenPropertyDetail(id)
  const deleteMutation = useDeleteCitizenProperty(id ?? '')
  const canEdit = property ? isPropertyEditable(property.status) : false

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center px-5 py-8">
        <Loader2 className="size-8 animate-spin text-app-muted" />
      </div>
    )
  }

  if (isError || !property || !id) {
    return (
      <div className="flex flex-col items-center gap-4 px-5 py-8">
        <p className="text-app-muted">{t('property.detail.loadError')}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="min-h-12 rounded-lg border border-app-border bg-app-surface px-4 py-3 font-semibold"
        >
          {t('common.retryLoad')}
        </button>
      </div>
    )
  }

  return (
    <FadeSlideIn className="flex flex-col gap-6 px-5 py-6 md:px-10 md:py-8">
      <SEO
        noIndex
        useDefaults={false}
        title={t('seo.propertyDetailTitle', { address: property.writtenAddress })}
        description={t('seo.propertyDetailDescription')}
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-3">
          <Link
            to="/citizen/dashboard"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-app-muted hover:text-app-text"
          >
            <ArrowLeft className="size-4" />
            {t('property.detail.backToList')}
          </Link>
          <SafeText as="h1" value={property.writtenAddress} className="text-2xl font-medium text-app-text md:text-3xl" />
          <StatusBadge status={property.status} />
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 lg:grid-cols-[1fr_1.2fr]"
      >
        <dl className="flex flex-col gap-4 rounded-lg border border-app-border bg-app-surface p-6">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-app-muted">{t('common.buildingDetail')}</dt>
            <dd className="mt-1 text-app-text"><SafeText value={property.buildingDetails} maxLength={200} /></dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-app-muted">{t('common.owner')}</dt>
            <dd className="mt-1 text-app-text"><SafeText value={property.ownerName} maxLength={120} /></dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-app-muted">{t('property.register.damageLevel')}</dt>
            <dd className="mt-1 text-app-text">{t(`property.damageLevel.${property.damageLevel}`)}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-app-muted">{t('common.coordinates', { lat: property.latitude.toFixed(5), lng: property.longitude.toFixed(5) })}</dt>
          </div>
          {property.inspectionNotes ? (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-app-muted">{t('common.notes')}</dt>
              <dd className="mt-1 text-app-text"><SafeText value={property.inspectionNotes} maxLength={2000} /></dd>
            </div>
          ) : null}
        </dl>

        <div className="rounded-lg border border-app-border bg-app-surface p-6">
          <h2 className="mb-4 text-lg font-semibold text-app-text">{t('common.evidence')}</h2>
          <EvidenceImageGallery urls={property.evidenceUrls} />
        </div>
      </motion.section>

      <section className="rounded-lg border border-app-border bg-app-surface p-6">
        {canEdit ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-app-muted">{t('property.detail.editableHint')}</p>
            <div className="flex flex-wrap gap-3">
              <SecondaryButton type="button" onClick={() => navigate(`/citizen/properties/${id}/edit`)}>
                <Pencil className="size-4" />
                {t('property.detail.update')}
              </SecondaryButton>
              <button
                type="button"
                disabled={deleteMutation.isPending}
                onClick={() => {
                  if (window.confirm(t('property.detail.deleteConfirm'))) {
                    deleteMutation.mutate()
                  }
                }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                {deleteMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Trash2 className="size-4" />
                )}
                {t('property.detail.delete')}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-app-muted">{t('property.detail.lockedHint')}</p>
        )}
        {deleteMutation.error ? (
          <p role="alert" className="mt-3 text-sm text-app-warning">{deleteMutation.error.message}</p>
        ) : null}
      </section>
    </FadeSlideIn>
  )
}
