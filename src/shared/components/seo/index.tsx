import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { DEFAULT_SEO, resolveAbsoluteUrl } from '../../config/seo'
import { applyPageSeo, type PageSeoConfig } from '../../utils/seo/update-document-meta'

export interface SEOProps extends Partial<PageSeoConfig> {
  /** When true, merges with DEFAULT_SEO for unspecified fields. Default: true */
  useDefaults?: boolean
}

/**
 * Reusable SEO component for SPA routes.
 * Updates `document.title`, meta tags, Open Graph and Twitter Cards via the native DOM API.
 */
export function SEO({
  useDefaults = true,
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  ogType,
  ogLocale,
  twitterCard,
  noIndex,
  canonicalPath,
}: SEOProps) {
  const { i18n } = useTranslation()

  useEffect(() => {
    const base: PageSeoConfig = useDefaults
      ? {
          title: DEFAULT_SEO.title,
          description: DEFAULT_SEO.description,
          keywords: DEFAULT_SEO.keywords,
          ogType: DEFAULT_SEO.ogType,
          ogLocale: DEFAULT_SEO.ogLocale,
          ogImage: resolveAbsoluteUrl(DEFAULT_SEO.ogImagePath),
          twitterCard: DEFAULT_SEO.twitterCard,
        }
      : {
          title: title ?? DEFAULT_SEO.title,
          description: description ?? DEFAULT_SEO.description,
        }

    const resolved: PageSeoConfig = {
      ...base,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(keywords ? { keywords } : {}),
      ...(ogTitle ? { ogTitle } : {}),
      ...(ogDescription ? { ogDescription } : {}),
      ...(ogImage ? { ogImage: resolveAbsoluteUrl(ogImage) } : {}),
      ...(ogType ? { ogType } : {}),
      ...(ogLocale ? { ogLocale } : {}),
      ...(twitterCard ? { twitterCard } : {}),
      ...(typeof noIndex === 'boolean' ? { noIndex } : {}),
      ...(canonicalPath ? { canonicalPath: resolveAbsoluteUrl(canonicalPath) } : {}),
    }

    if (i18n.language === 'en' && !title && useDefaults) {
      resolved.title = 'Reporta Tu Hogar Venezuela | Structural Damage Reporting'
      resolved.description =
        'Independent citizen platform to report, map and assess structural damage, cracks and housing risks in Venezuela.'
      resolved.ogTitle = resolved.title
      resolved.ogDescription = resolved.description
    }

    applyPageSeo(resolved)
  }, [
    useDefaults,
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogType,
    ogLocale,
    twitterCard,
    noIndex,
    canonicalPath,
    i18n.language,
  ])

  return null
}
