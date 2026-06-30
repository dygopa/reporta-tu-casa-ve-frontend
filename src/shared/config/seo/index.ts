/** Default SEO copy for the public platform (Spanish — primary market). */
export const DEFAULT_SEO = {
  title: 'Reporta Tu Hogar Venezuela | Reporte de Daños Estructurales en Viviendas',
  description:
    'Plataforma ciudadana independiente para reportar, mapear y evaluar daños estructurales, grietas y riesgos en viviendas y edificaciones residenciales en Venezuela.',
  keywords:
    'reporta Tu Hogar venezuela, reporte de daños estructurales, evaluar grietas vivienda, daños por sismos venezuela, inspeccion de viviendas, fallas estructurales caracas, fallas de infraestructura, riesgo habitacional',
  ogType: 'website',
  ogLocale: 'es_VE',
  ogImagePath: '/og-image.png',
  twitterCard: 'summary_large_image' as const,
} as const

export function resolveSiteOrigin(): string {
  const configured = import.meta.env.VITE_SITE_URL?.trim()
  if (configured) {
    return configured.replace(/\/$/, '')
  }

  if (typeof window !== 'undefined') {
    return window.location.origin
  }

  return ''
}

export function resolveAbsoluteUrl(path: string): string {
  const origin = resolveSiteOrigin()
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return origin ? `${origin}${normalizedPath}` : normalizedPath
}
