import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import type { PropertyResponse } from '../../../../shared/types/platform'
import { damageMarkerColor } from '../../../../shared/utils/map-marker-colors'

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

interface AuditorPropertyMapProps {
  property: PropertyResponse | null | undefined
}

export function AuditorPropertyMap({ property }: AuditorPropertyMapProps) {
  const { t } = useTranslation()

  const center = useMemo(() => {
    if (!property) return [10.4806, -66.9036] as [number, number]
    return [property.latitude, property.longitude] as [number, number]
  }, [property])

  return (
    <AnimatePresence mode="wait">
      {property ? (
        <motion.div
          key={property.id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-lg border border-app-border"
        >
          <div className="border-b border-app-border bg-app-surface px-4 py-3">
            <p className="text-sm font-medium text-app-text">{t('auditor.map.selectedTitle')}</p>
            <p className="text-xs text-app-muted">{property.writtenAddress}</p>
          </div>
          <div className="h-72 w-full">
            <MapContainer center={center} zoom={15} className="h-full w-full">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker
                position={[property.latitude, property.longitude]}
                icon={L.divIcon({
                  className: '',
                  html: `<span style="display:block;width:14px;height:14px;border-radius:9999px;background:${damageMarkerColor(property.damageLevel).fill};border:2px solid ${damageMarkerColor(property.damageLevel).stroke};box-shadow:0 1px 4px rgba(0,0,0,.25);"></span>`,
                  iconSize: [14, 14],
                  iconAnchor: [7, 7],
                })}
              />
            </MapContainer>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
