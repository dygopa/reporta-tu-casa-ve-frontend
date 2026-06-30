import { Loader2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import {
  MIN_DAMAGE_IMAGES,
  MIN_RESIDENCY_PROOF_IMAGES,
} from '../../../../shared/constants/platform'
import type { DamageLevel } from '../../../../shared/types/platform'
import { WizardShell } from '../../../../shared/components/layout/wizard-shell'
import { SEO } from '../../../../shared/components/seo'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { SecondaryButton } from '../../../../shared/components/ui/secondary-button'
import { FormInput } from '../form/input'
import { ImageUploader } from '../image-uploader'
import { LocationPicker } from '../location-picker'
import { useRegisterProperty } from '../../hooks/properties/useRegisterProperty'
import type { PropertyRegistrationFormValues } from '../../hooks/properties/useRegisterProperty'
import { REGISTRATION_STEPS, usePropertyFormDraft } from '../../hooks/properties/usePropertyFormDraft'

const DAMAGE_LEVELS: DamageLevel[] = ['TOTAL_LOSS', 'SEVERE_STRUCTURAL', 'LIGHT_DAMAGE']

const INITIAL_VALUES: PropertyRegistrationFormValues = {
  writtenAddress: '',
  buildingApartmentNumber: '',
  legalOwnerName: '',
  damageLevel: 'SEVERE_STRUCTURAL',
  location: null,
  damageImages: [],
  residencyProofImages: [],
}

function isStepComplete(
  step: number,
  values: PropertyRegistrationFormValues,
): boolean {
  if (step === 0) {
    return (
      values.writtenAddress.trim().length > 0 &&
      values.buildingApartmentNumber.trim().length > 0 &&
      values.legalOwnerName.trim().length > 0
    )
  }

  if (step === 1) {
    return values.location !== null
  }

  if (step === 2) {
    return (
      values.damageImages.length >= MIN_DAMAGE_IMAGES &&
      values.residencyProofImages.length >= MIN_RESIDENCY_PROOF_IMAGES
    )
  }

  return true
}

export function PropertyRegistrationForm() {
  const { t } = useTranslation()
  const { registerProperty, isSubmitting, submitError } = useRegisterProperty()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [currentStep, setCurrentStep] = useState(0)
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})
  const { draftRestored, dismissDraftNotice } = usePropertyFormDraft(
    values,
    setValues,
    currentStep,
    setCurrentStep,
  )

  const steps = useMemo(
    () =>
      REGISTRATION_STEPS.map((id) => ({
        id,
        title: t(`property.steps.${id}.title`),
        subtitle: t(`property.steps.${id}.subtitle`),
      })),
    [t],
  )

  const validateStep = (step: number) => {
    const next: Partial<Record<string, string>> = {}

    if (step === 0) {
      if (!values.writtenAddress.trim()) next.writtenAddress = t('property.validation.writtenAddressRequired')
      if (!values.buildingApartmentNumber.trim()) next.buildingApartmentNumber = t('property.validation.buildingRequired')
      if (!values.legalOwnerName.trim()) next.legalOwnerName = t('property.validation.ownerRequired')
    }

    if (step === 1 && !values.location) {
      next.location = t('property.validation.locationRequired')
    }

    if (step === 2) {
      if (values.damageImages.length < MIN_DAMAGE_IMAGES) {
        next.damageImages = t('property.validation.damageImagesMin', { count: MIN_DAMAGE_IMAGES })
      }
      if (values.residencyProofImages.length < MIN_RESIDENCY_PROOF_IMAGES) {
        next.residencyProofImages = t('property.validation.residencyMin')
      }
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const validateAll = () => {
    for (let step = 0; step < REGISTRATION_STEPS.length - 1; step += 1) {
      if (!validateStep(step)) {
        setCurrentStep(step)
        return false
      }
    }
    return true
  }

  const handleContinue = () => {
    if (!validateStep(currentStep)) return
    if (currentStep < REGISTRATION_STEPS.length - 1) {
      setCurrentStep((step) => step + 1)
      setErrors({})
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1)
      setErrors({})
    }
  }

  const handleSubmit = () => {
    if (!validateAll()) return
    registerProperty(values)
  }

  const isLastStep = currentStep === REGISTRATION_STEPS.length - 1
  const stepId = REGISTRATION_STEPS[currentStep]
  const canContinue = isStepComplete(currentStep, values)

  return (
    <>
      <SEO
        noIndex
        useDefaults={false}
        title={t('seo.registerPropertyTitle')}
        description={t('seo.registerPropertyDescription')}
      />
      <WizardShell
      steps={steps}
      currentStep={currentStep}
      mobileStepLabel={t('common.stepOf', {
        current: currentStep + 1,
        total: steps.length,
        label: steps[currentStep]?.title ?? '',
      })}
    >
      <div className="flex flex-1 flex-col gap-6">
        <header>
          <h1 className="text-2xl font-medium text-app-text md:text-3xl">{t('property.register.title')}</h1>
          <p className="mt-2 text-sm text-app-muted md:text-base">
            {steps[currentStep]?.subtitle}
          </p>
        </header>

        {draftRestored ? (
          <div
            role="status"
            className="flex items-start justify-between gap-4 rounded-lg border border-zinc-200 bg-linear-to-r from-app-focus/10 to-app-focus/50 px-4 py-3 text-sm font-medium text-app-text"
          >
            <span>{t('property.register.draftRestored')}</span>
            <button type="button" onClick={dismissDraftNotice} aria-label={t('common.close')}>
              <X className="size-4" />
            </button>
          </div>
        ) : null}

        <div className="flex flex-1 flex-col gap-6">
          {stepId === 'registration' ? (
            <div className="flex flex-col gap-5">
              <FormInput
                id="written-address"
                label={t('property.register.writtenAddress')}
                value={values.writtenAddress}
                onChange={(event) => setValues((current) => ({ ...current, writtenAddress: event.target.value }))}
                error={errors.writtenAddress}
                disabled={isSubmitting}
              />
              <FormInput
                id="building-apartment"
                label={t('property.register.buildingApartment')}
                value={values.buildingApartmentNumber}
                onChange={(event) => setValues((current) => ({ ...current, buildingApartmentNumber: event.target.value }))}
                error={errors.buildingApartmentNumber}
                disabled={isSubmitting}
              />
              <FormInput
                id="legal-owner"
                label={t('property.register.legalOwner')}
                value={values.legalOwnerName}
                onChange={(event) => setValues((current) => ({ ...current, legalOwnerName: event.target.value }))}
                error={errors.legalOwnerName}
                disabled={isSubmitting}
              />
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-app-text">{t('property.register.damageLevel')}</span>
                <select
                  value={values.damageLevel}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      damageLevel: event.target.value as DamageLevel,
                    }))
                  }
                  className="min-h-12 rounded-lg border border-app-border bg-app-input px-4 py-3 text-app-text focus:border-app-focus focus:outline-none focus:ring-2 focus:ring-app-focus/20"
                >
                  {DAMAGE_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {t(`property.damageLevel.${level}`)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : null}

          {stepId === 'location' ? (
            <LocationPicker
              value={values.location}
              onChange={(location) => setValues((current) => ({ ...current, location }))}
              error={errors.location}
              disabled={isSubmitting}
            />
          ) : null}

          {stepId === 'evidence' ? (
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:gap-6">
              <ImageUploader
                label={t('property.evidence.damageLabel')}
                description={t('property.evidence.damageDescription', { count: MIN_DAMAGE_IMAGES })}
                images={values.damageImages}
                minRequired={MIN_DAMAGE_IMAGES}
                error={errors.damageImages}
                disabled={isSubmitting}
                onAdd={(files) => setValues((current) => ({ ...current, damageImages: [...current.damageImages, ...files] }))}
                onRemove={(index) => setValues((current) => ({ ...current, damageImages: current.damageImages.filter((_, i) => i !== index) }))}
              />
              <ImageUploader
                label={t('property.evidence.residencyLabel')}
                description={t('property.evidence.residencyDescription')}
                images={values.residencyProofImages}
                minRequired={MIN_RESIDENCY_PROOF_IMAGES}
                maxAllowed={3}
                error={errors.residencyProofImages}
                disabled={isSubmitting}
                onAdd={(files) => setValues((current) => ({ ...current, residencyProofImages: [...current.residencyProofImages, ...files] }))}
                onRemove={(index) => setValues((current) => ({ ...current, residencyProofImages: current.residencyProofImages.filter((_, i) => i !== index) }))}
              />
            </div>
          ) : null}

          {stepId === 'validation' ? (
            <div className="rounded-lg border border-app-border bg-app-surface p-6">
              <h2 className="text-lg font-semibold text-app-text">{t('property.review.title')}</h2>
              <p className="mt-1 text-sm text-app-muted">{t('property.review.subtitle')}</p>
              <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.address')}</dt>
                  <dd className="mt-1 text-app-text">{values.writtenAddress || '—'}</dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.building')}</dt>
                  <dd className="mt-1 text-app-text">{values.buildingApartmentNumber || '—'}</dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.owner')}</dt>
                  <dd className="mt-1 text-app-text">{values.legalOwnerName || '—'}</dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.damageLevel')}</dt>
                  <dd className="mt-1 text-app-text">{t(`property.damageLevel.${values.damageLevel}`)}</dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.location.title')}</dt>
                  <dd className="mt-1 text-app-text">
                    {values.location
                      ? t('property.review.locationSet')
                      : t('property.review.locationMissing')}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.damagePhotos')}</dt>
                  <dd className="mt-1 text-app-text">{values.damageImages.length}</dd>
                </div>
                <div>
                  <dt className="font-medium text-app-muted">{t('property.review.residencyPhotos')}</dt>
                  <dd className="mt-1 text-app-text">{values.residencyProofImages.length}</dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>

        {submitError ? (
          <p role="alert" className="rounded-lg border border-app-warning/30 bg-app-warning-soft px-4 py-3 text-sm text-app-warning">
            {submitError}
          </p>
        ) : null}

        <footer className="mt-auto flex flex-col-reverse gap-3 border-t border-app-border pt-6 sm:flex-row sm:justify-between">
          <SecondaryButton
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0 || isSubmitting}
            className="w-full sm:w-auto"
          >
            {t('property.register.back')}
          </SecondaryButton>
          {isLastStep ? (
            <PrimaryButton
              type="button"
              size="lg"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  {t('property.register.submitting')}
                </>
              ) : (
                t('property.register.submitFinal')
              )}
            </PrimaryButton>
          ) : (
            <motion.div
              animate={{ opacity: canContinue ? 1 : 0.42 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-full sm:w-auto"
            >
              <PrimaryButton
                type="button"
                size="lg"
                onClick={handleContinue}
                disabled={!canContinue || isSubmitting}
                className="w-full sm:w-auto"
              >
                {t('property.register.continue')}
              </PrimaryButton>
            </motion.div>
          )}
        </footer>
      </div>
    </WizardShell>
    </>
  )
}
