import { Loader2 } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { CircleMarker, MapContainer, TileLayer, Tooltip } from 'react-leaflet'
import { motion } from 'motion/react'
import 'leaflet/dist/leaflet.css'
import type { AdminMapPoint, DamageLevel } from '../../../../shared/types/platform'
import {
  damageMarkerColor,
  damageMarkerRadius,
} from '../../../../shared/utils/map-marker-colors'

interface AdminDamageMapProps {
  points: AdminMapPoint[] | undefined
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

const LEGEND_LEVELS: DamageLevel[] = ['TOTAL_LOSS', 'SEVERE_STRUCTURAL', 'LIGHT_DAMAGE']

export function AdminDamageMap({ points, isLoading, isError, onRetry }: AdminDamageMapProps) {
  const { t } = useTranslation()

  const center = useMemo(() => {
    if (!points?.length) return [10.4806, -66.9036] as [number, number]
    const lat = points.reduce((sum, point) => sum + point.latitude, 0) / points.length
    const lng = points.reduce((sum, point) => sum + point.longitude, 0) / points.length
    return [lat, lng] as [number, number]
  }, [points])

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.22, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border border-app-border bg-app-surface p-6"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-medium text-app-text">{t('admin.map.title')}</h2>
          <p className="mt-1 text-sm text-app-muted">
            {t('admin.map.subtitle')}
            {points ? (
              <span className="ml-2 font-medium text-app-text">
                ({t('admin.map.pointsCount', { count: points.length })})
              </span>
            ) : null}
          </p>
        </div>
        <ul className="flex flex-wrap gap-3 text-xs font-medium text-app-muted">
          {LEGEND_LEVELS.map((level) => {
            const colors = damageMarkerColor(level)
            return (
              <li key={level} className="inline-flex items-center gap-2">
                <span
                  className="size-3 rounded-full border"
                  style={{ backgroundColor: colors.fill, borderColor: colors.stroke }}
                />
                {t(`property.damageLevel.${level}`)}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="overflow-hidden rounded-lg border border-app-border">
        <div className="relative h-80 w-full xl:h-[420px]">
          {isLoading ? (
            <div className="flex h-full items-center justify-center bg-app-bg">
              <Loader2 className="size-8 animate-spin text-app-muted" />
            </div>
          ) : isError ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 bg-app-bg">
              <p className="text-sm text-app-muted">{t('admin.map.loadError')}</p>
              <button
                type="button"
                onClick={onRetry}
                className="min-h-10 rounded-lg border border-app-border bg-white px-4 py-2 text-sm font-semibold"
              >
                {t('common.retry')}
              </button>
            </div>
          ) : !points?.length ? (
            <div className="flex h-full items-center justify-center bg-app-bg text-sm text-app-muted">
              {t('admin.map.empty')}
            </div>
          ) : (
            <MapContainer center={center} zoom={11} className="h-full w-full">
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {points.map((point) => {
                const colors = damageMarkerColor(point.damageLevel)
                return (
                  <CircleMarker
                    key={point.id}
                    center={[point.latitude, point.longitude]}
                    radius={damageMarkerRadius(point.damageLevel)}
                    pathOptions={{
                      color: colors.stroke,
                      fillColor: colors.fill,
                      fillOpacity: 0.85,
                      weight: 2,
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -4]} opacity={0.95}>
                      {t(`property.damageLevel.${point.damageLevel}`)}
                      {' · '}
                      {t(`propertyStatus.${point.status}`)}
                    </Tooltip>
                  </CircleMarker>
                )
              })}
            </MapContainer>
          )}
        </div>
      </div>
    </motion.section>
  )
}
