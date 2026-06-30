import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { i18n } from '../../../../shared/i18n'
import { registerPropertyWithEvidence } from '../../api/properties'
import { getCitizenToken } from '../../../../shared/utils/auth-storage'
import { sanitizeTextInput } from '../../../../shared/utils/sanitize-text'
import type { DamageLevel } from '../../../../shared/types/platform'
import type { GeoCoordinates } from '../../../../shared/types/platform'
import { clearPropertyFormDraft } from './usePropertyFormDraft'

export interface PropertyRegistrationFormValues {
  writtenAddress: string
  buildingApartmentNumber: string
  legalOwnerName: string
  damageLevel: DamageLevel
  location: GeoCoordinates | null
  damageImages: File[]
  residencyProofImages: File[]
}

export function useRegisterProperty() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const token = getCitizenToken()

  const mutation = useMutation({
    mutationFn: async (values: PropertyRegistrationFormValues) => {
      if (!token) {
        throw new Error(i18n.t('errors.sessionExpired'))
      }

      if (!values.location) {
        throw new Error(i18n.t('errors.locationRequired'))
      }

      const formData = new FormData()
      formData.append('ownerName', sanitizeTextInput(values.legalOwnerName, 120))
      formData.append('writtenAddress', sanitizeTextInput(values.writtenAddress, 500))
      formData.append(
        'buildingDetails',
        sanitizeTextInput(values.buildingApartmentNumber, 200),
      )
      formData.append('latitude', String(values.location.latitude))
      formData.append('longitude', String(values.location.longitude))
      formData.append('damageLevel', values.damageLevel)

      for (const file of values.damageImages) {
        formData.append('damageImages', file)
      }

      for (const file of values.residencyProofImages) {
        formData.append('residencyProofImages', file)
      }

      return registerPropertyWithEvidence(token, formData)
    },
    onSuccess: () => {
      clearPropertyFormDraft()
      queryClient.invalidateQueries({ queryKey: ['citizen-properties'] })
      navigate('/citizen/dashboard')
    },
  })

  return {
    registerProperty: mutation.mutate,
    isSubmitting: mutation.isPending,
    submitError: mutation.error?.message ?? null,
    isSuccess: mutation.isSuccess,
  }
}
