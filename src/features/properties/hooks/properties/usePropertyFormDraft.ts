import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import type { DamageLevel, GeoCoordinates } from '../../../../shared/types/platform'
import type { PropertyRegistrationFormValues } from './useRegisterProperty'

export const PROPERTY_FORM_DRAFT_KEY = 'helpmyplace.property-form.draft'

export const REGISTRATION_STEPS = ['registration', 'location', 'evidence', 'validation'] as const
export type RegistrationStepId = (typeof REGISTRATION_STEPS)[number]

export interface PropertyFormDraft {
  writtenAddress: string
  buildingApartmentNumber: string
  legalOwnerName: string
  damageLevel: DamageLevel
  location: GeoCoordinates | null
  currentStep: number
}

function isDamageLevel(value: unknown): value is DamageLevel {
  return (
    value === 'TOTAL_LOSS' ||
    value === 'SEVERE_STRUCTURAL' ||
    value === 'LIGHT_DAMAGE'
  )
}

function isGeoCoordinates(value: unknown): value is GeoCoordinates {
  if (!value || typeof value !== 'object') return false
  const coords = value as Record<string, unknown>
  return typeof coords.latitude === 'number' && typeof coords.longitude === 'number'
}

function clampStep(step: unknown): number {
  if (typeof step !== 'number' || Number.isNaN(step)) return 0
  return Math.min(Math.max(Math.floor(step), 0), REGISTRATION_STEPS.length - 1)
}

export function parsePropertyFormDraft(raw: string | null): PropertyFormDraft | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<PropertyFormDraft>
    if (
      typeof parsed.writtenAddress !== 'string' ||
      typeof parsed.buildingApartmentNumber !== 'string' ||
      typeof parsed.legalOwnerName !== 'string' ||
      !isDamageLevel(parsed.damageLevel)
    ) {
      return null
    }
    return {
      writtenAddress: parsed.writtenAddress,
      buildingApartmentNumber: parsed.buildingApartmentNumber,
      legalOwnerName: parsed.legalOwnerName,
      damageLevel: parsed.damageLevel,
      location: isGeoCoordinates(parsed.location) ? parsed.location : null,
      currentStep: clampStep(parsed.currentStep),
    }
  } catch {
    return null
  }
}

export function loadPropertyFormDraft(): PropertyFormDraft | null {
  return parsePropertyFormDraft(localStorage.getItem(PROPERTY_FORM_DRAFT_KEY))
}

export function clearPropertyFormDraft(): void {
  localStorage.removeItem(PROPERTY_FORM_DRAFT_KEY)
}

function toDraft(values: PropertyRegistrationFormValues, currentStep: number): PropertyFormDraft {
  return {
    writtenAddress: values.writtenAddress,
    buildingApartmentNumber: values.buildingApartmentNumber,
    legalOwnerName: values.legalOwnerName,
    damageLevel: values.damageLevel,
    location: values.location,
    currentStep: clampStep(currentStep),
  }
}

function hasDraftContent(draft: PropertyFormDraft): boolean {
  return Boolean(
    draft.writtenAddress.trim() ||
      draft.buildingApartmentNumber.trim() ||
      draft.legalOwnerName.trim() ||
      draft.location ||
      draft.currentStep > 0,
  )
}

export function usePropertyFormDraft(
  values: PropertyRegistrationFormValues,
  setValues: Dispatch<SetStateAction<PropertyRegistrationFormValues>>,
  currentStep: number,
  setCurrentStep: Dispatch<SetStateAction<number>>,
) {
  const [draftRestored, setDraftRestored] = useState(false)
  const hydratedRef = useRef(false)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (hydratedRef.current) return
    hydratedRef.current = true

    const draft = loadPropertyFormDraft()
    if (!draft || !hasDraftContent(draft)) return

    setValues((current) => ({
      ...current,
      writtenAddress: draft.writtenAddress,
      buildingApartmentNumber: draft.buildingApartmentNumber,
      legalOwnerName: draft.legalOwnerName,
      damageLevel: draft.damageLevel,
      location: draft.location,
    }))
    setCurrentStep(draft.currentStep)
    setDraftRestored(true)
  }, [setCurrentStep, setValues])

  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)

    saveTimerRef.current = setTimeout(() => {
      const draft = toDraft(values, currentStep)
      if (hasDraftContent(draft)) {
        localStorage.setItem(PROPERTY_FORM_DRAFT_KEY, JSON.stringify(draft))
      } else {
        clearPropertyFormDraft()
      }
    }, 400)

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [values, currentStep])

  const dismissDraftNotice = useCallback(() => setDraftRestored(false), [])

  return { draftRestored, dismissDraftNotice }
}
