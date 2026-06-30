import { useMapEvents } from 'react-leaflet'
import type { GeoCoordinates } from '../../../../../shared/types/platform'

interface MapClickHandlerProps {
  onSelect: (coordinates: GeoCoordinates) => void
  disabled?: boolean
}

export function MapClickHandler({ onSelect, disabled }: MapClickHandlerProps) {
  useMapEvents({
    click(event) {
      if (disabled) return
      onSelect({ latitude: event.latlng.lat, longitude: event.latlng.lng })
    },
  })
  return null
}
