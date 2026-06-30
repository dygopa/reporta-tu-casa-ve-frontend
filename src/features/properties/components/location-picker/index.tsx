import L from 'leaflet'
import { Loader2, MapPin, Navigation } from 'lucide-react'
import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import { CARACAS_CENTER } from '../../../../shared/constants/platform'
import type { GeoCoordinates } from '../../../../shared/types/platform'
import { SecondaryButton } from '../../../../shared/components/ui/secondary-button'
import { MapClickHandler } from './map-click-handler'
import { MapViewController } from './map-view-controller'

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

L.Marker.prototype.options.icon = defaultIcon

export interface LocationPickerProps {
  value: GeoCoordinates | null
  onChange: (coordinates: GeoCoordinates) => void
  error?: string
  disabled?: boolean
}

export function LocationPicker({ value, onChange, error, disabled = false }: LocationPickerProps) {
  const { t } = useTranslation()
  const [isLocating, setIsLocating] = useState(false)
  const [gpsError, setGpsError] = useState<string | null>(null)
  const activeCenter = value ?? CARACAS_CENTER

  const handleUseCurrentLocation = useCallback(() => {
    if (disabled || isLocating) return
    if (!navigator.geolocation) {
      setGpsError(t('property.gps.unsupported'))
      return
    }
    setIsLocating(true)
    setGpsError(null)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onChange({ latitude: position.coords.latitude, longitude: position.coords.longitude })
        setIsLocating(false)
      },
      () => {
        setGpsError(t('property.gps.failed'))
        setIsLocating(false)
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    )
  }, [disabled, isLocating, onChange, t])

  const feedbackMessage = error ?? gpsError

  return (
    <section aria-labelledby="location-picker-label" className="flex w-full flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="location-picker-label" className="text-sm font-semibold text-app-text">
            {t('property.location.title')}
          </h2>
          <p className="text-sm text-app-muted">{t('property.location.subtitle')}</p>
        </div>
        <SecondaryButton
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={disabled || isLocating}
          className="w-full sm:w-auto"
        >
          {isLocating ? <Loader2 className="size-5 animate-spin" /> : <Navigation className="size-5" />}
          {isLocating ? t('property.location.locating') : t('property.location.useGps')}
        </SecondaryButton>
      </div>
      <div className="overflow-hidden rounded-lg border border-app-border">
        <div className="h-64 w-full md:h-80">
          <MapContainer center={[activeCenter.latitude, activeCenter.longitude]} zoom={13} scrollWheelZoom={!disabled} className="h-full w-full">
            <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MapClickHandler onSelect={onChange} disabled={disabled} />
            <MapViewController center={activeCenter} />
            {value ? <Marker position={[value.latitude, value.longitude]} /> : null}
          </MapContainer>
        </div>
      </div>
      <div className="flex items-start gap-2 rounded-lg border border-app-border bg-app-input px-4 py-3">
        <MapPin className="mt-0.5 size-5 shrink-0 text-app-forest" />
        <p className="text-sm text-app-text">
          {value
            ? t('common.coordinates', {
                lat: value.latitude.toFixed(5),
                lng: value.longitude.toFixed(5),
              })
            : t('common.noLocationSelected')}
        </p>
      </div>
      {feedbackMessage ? <p role="alert" className="text-sm font-medium text-app-warning">{feedbackMessage}</p> : null}
    </section>
  )
}
