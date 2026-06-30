import { ArrowLeft, Loader2 } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FadeSlideIn } from '../../../../shared/components/ui/fade-slide-in'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { FormInput } from '../form/input'
import { LocationPicker } from '../location-picker'
import type { DamageLevel, GeoCoordinates } from '../../../../shared/types/platform'
import {
  useCitizenPropertyDetail,
  useUpdateCitizenProperty,
} from '../../hooks/properties/useCitizenPropertyDetail'
import { isPropertyEditable } from '../../../../shared/components/ui/status-badge'

const DAMAGE_LEVELS: DamageLevel[] = ['TOTAL_LOSS', 'SEVERE_STRUCTURAL', 'LIGHT_DAMAGE']

export function PropertyEditForm() {
  const { t } = useTranslation()
  const { id } = useParams<{ id: string }>()
  const { data: property, isLoading, isError } = useCitizenPropertyDetail(id)
  const updateMutation = useUpdateCitizenProperty(id ?? '')

  const [ownerName, setOwnerName] = useState('')
  const [writtenAddress, setWrittenAddress] = useState('')
  const [buildingDetails, setBuildingDetails] = useState('')
  const [damageLevel, setDamageLevel] = useState<DamageLevel>('SEVERE_STRUCTURAL')
  const [location, setLocation] = useState<GeoCoordinates | null>(null)

  useEffect(() => {
    if (!property) return
    setOwnerName(property.ownerName)
    setWrittenAddress(property.writtenAddress)
    setBuildingDetails(property.buildingDetails)
    setDamageLevel(property.damageLevel)
    setLocation({ latitude: property.latitude, longitude: property.longitude })
  }, [property])

  if (isLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center px-5 py-8">
        <Loader2 className="size-8 animate-spin text-app-muted" />
      </div>
    )
  }

  if (isError || !property || !id) {
    return <Navigate to="/citizen/dashboard" replace />
  }

  if (!isPropertyEditable(property.status)) {
    return <Navigate to={`/citizen/properties/${id}`} replace />
  }

  return (
    <FadeSlideIn className="flex flex-col gap-6 px-5 py-6 md:px-10 md:py-8">
      <Link
        to={`/citizen/properties/${id}`}
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-app-muted hover:text-app-text"
      >
        <ArrowLeft className="size-4" />
        {t('property.detail.backToDetail')}
      </Link>

      <header>
        <h1 className="text-2xl font-medium text-app-text">{t('property.detail.editTitle')}</h1>
        <p className="mt-2 text-sm text-app-muted">{t('property.detail.editSubtitle')}</p>
      </header>

      <form
        className="flex max-w-2xl flex-col gap-5"
        onSubmit={(event) => {
          event.preventDefault()
          if (!location) return
          updateMutation.mutate({
            ownerName,
            writtenAddress,
            buildingDetails,
            latitude: location.latitude,
            longitude: location.longitude,
            damageLevel,
          })
        }}
      >
        <FormInput
          id="edit-written-address"
          label={t('property.register.writtenAddress')}
          value={writtenAddress}
          onChange={(event) => setWrittenAddress(event.target.value)}
          disabled={updateMutation.isPending}
          required
        />
        <FormInput
          id="edit-building"
          label={t('property.register.buildingApartment')}
          value={buildingDetails}
          onChange={(event) => setBuildingDetails(event.target.value)}
          disabled={updateMutation.isPending}
          required
        />
        <FormInput
          id="edit-owner"
          label={t('property.register.legalOwner')}
          value={ownerName}
          onChange={(event) => setOwnerName(event.target.value)}
          disabled={updateMutation.isPending}
          required
        />
        <label className="flex flex-col gap-2 text-sm font-medium text-app-text">
          {t('property.register.damageLevel')}
          <select
            value={damageLevel}
            onChange={(event) => setDamageLevel(event.target.value as DamageLevel)}
            disabled={updateMutation.isPending}
            className="min-h-12 rounded-lg border border-app-border bg-app-input px-4 py-3 text-base"
          >
            {DAMAGE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {t(`property.damageLevel.${level}`)}
              </option>
            ))}
          </select>
        </label>
        <LocationPicker
          value={location}
          onChange={setLocation}
          disabled={updateMutation.isPending}
          error={!location ? t('errors.locationRequired') : undefined}
        />
        {updateMutation.error ? (
          <p role="alert" className="text-sm text-app-warning">{updateMutation.error.message}</p>
        ) : null}
        <PrimaryButton type="submit" disabled={updateMutation.isPending || !location} className="w-full sm:w-auto">
          {updateMutation.isPending ? <Loader2 className="size-5 animate-spin" /> : t('property.detail.saveChanges')}
        </PrimaryButton>
      </form>
    </FadeSlideIn>
  )
}
