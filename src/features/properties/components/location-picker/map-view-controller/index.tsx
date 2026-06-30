import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type { GeoCoordinates } from '../../../../../shared/types/platform'

interface MapViewControllerProps {
  center: GeoCoordinates
}

export function MapViewController({ center }: MapViewControllerProps) {
  const map = useMap()

  useEffect(() => {
    map.setView([center.latitude, center.longitude], map.getZoom(), { animate: true })
  }, [center.latitude, center.longitude, map])

  return null
}
