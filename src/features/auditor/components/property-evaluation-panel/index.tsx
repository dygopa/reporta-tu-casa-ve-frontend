import { Loader2, Phone, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'
import { FormInput } from '../../../properties/components/form/input'
import { SafeText } from '../../../../shared/components/safe-text'
import { EvidenceImageGallery } from '../../../../shared/components/ui/evidence-image-gallery'
import { usePropertyEvaluation } from '../../hooks/inspection/useEvaluateProperty'

interface PropertyEvaluationPanelProps {
  propertyId: string | null
  onClose: () => void
}

export function PropertyEvaluationPanel({ propertyId, onClose }: PropertyEvaluationPanelProps) {
  const { t } = useTranslation()
  const { property, isLoading, evaluate, isEvaluating, evaluateError } = usePropertyEvaluation(propertyId)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    setNotes('')
  }, [propertyId])

  const handleEvaluate = (decision: 'VERIFIED_GENUINE' | 'REJECTED_FRAUD') => {
    if (!propertyId) return
    evaluate(
      { decision, inspectionNotes: notes },
      {
        onSuccess: () => {
          setNotes('')
          onClose()
        },
      },
    )
  }

  return (
    <AnimatePresence mode="wait">
      {propertyId ? (
        <motion.aside
          key={propertyId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-lg border border-app-border bg-app-surface p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium text-app-text">{t('auditor.evaluation.title')}</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-app-border bg-white"
            >
              <X className="size-5" />
            </button>
          </div>
          {isLoading || !property ? (
            <Loader2 className="size-6 animate-spin text-app-muted" />
          ) : (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-app-muted">
                <SafeText value={property.writtenAddress} maxLength={500} />
                <span className="mx-1">{t('common.separator')}</span>
                <SafeText value={property.buildingDetails} maxLength={200} />
              </p>

              <section className="rounded-lg border border-app-border bg-app-bg p-4">
                <h3 className="mb-3 text-sm font-semibold text-app-text">
                  {t('auditor.evaluation.citizenContact')}
                </h3>
                {property.citizenContact ? (
                  <dl className="grid gap-3 text-sm">
                    <div className="flex items-start gap-3">
                      <User className="mt-0.5 size-4 shrink-0 text-app-forest" />
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-app-muted">
                          {t('auth.citizen.fullName')}
                        </dt>
                        <dd className="mt-0.5 font-medium text-app-text">
                          <SafeText value={property.citizenContact.fullName} maxLength={120} />
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 size-4 shrink-0 text-app-forest" />
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-app-muted">
                          {t('auth.citizen.phone')}
                        </dt>
                        <dd className="mt-0.5">
                          <a
                            href={`tel:${property.citizenContact.phone}`}
                            className="font-medium text-app-forest hover:underline"
                          >
                            {property.citizenContact.phone}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                ) : (
                  <p className="text-sm text-app-muted">{t('auditor.evaluation.contactUnavailable')}</p>
                )}
              </section>

              <EvidenceImageGallery
                urls={property.evidenceUrls}
                gridClassName="grid grid-cols-2 gap-2"
                thumbnailClassName="h-24 w-full object-cover"
              />
              <FormInput
                id="inspection-notes"
                label={t('auditor.evaluation.notesLabel')}
                multiline
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                disabled={isEvaluating}
              />
              {evaluateError ? (
                <p role="alert" className="text-sm text-app-warning">{evaluateError}</p>
              ) : null}
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={isEvaluating || notes.trim().length < 10}
                  onClick={() => handleEvaluate('VERIFIED_GENUINE')}
                  className="min-h-12 rounded-lg bg-app-forest px-4 py-3 font-semibold text-white disabled:opacity-50"
                >
                  {t('auditor.evaluation.verify')}
                </button>
                <button
                  type="button"
                  disabled={isEvaluating || notes.trim().length < 10}
                  onClick={() => handleEvaluate('REJECTED_FRAUD')}
                  className="min-h-12 rounded-lg bg-app-sand px-4 py-3 font-semibold text-app-sand-text disabled:opacity-50"
                >
                  {t('auditor.evaluation.reject')}
                </button>
              </div>
            </div>
          )}
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
