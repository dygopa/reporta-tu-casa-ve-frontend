import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import { DEFAULT_SEO, resolveAbsoluteUrl } from '../../config/seo'
import { applyPageSeo } from '../../utils/seo/update-document-meta'

const PRIVATE_ROUTE_PREFIXES = [
  '/citizen/dashboard',
  '/citizen/register',
  '/citizen/properties/',
  '/auditor/',
  '/admin/',
  '/properties/',
] as const

/**
 * Applies baseline SEO for routes that do not mount their own `<SEO />` component.
 * Public citizen login is handled inside `CitizenLoginForm` (dynamic identify/register phase).
 */
export function RouteSeoHandler() {
  const location = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    if (location.pathname === '/citizen/login') {
      return
    }

    const isPrivate = PRIVATE_ROUTE_PREFIXES.some((prefix) =>
      location.pathname.startsWith(prefix),
    )

    if (isPrivate) {
      applyPageSeo({
        title: `${DEFAULT_SEO.title} | ${t('seo.privateArea')}`,
        description: DEFAULT_SEO.description,
        noIndex: true,
        ogImage: resolveAbsoluteUrl(DEFAULT_SEO.ogImagePath),
        ogType: DEFAULT_SEO.ogType,
        ogLocale: DEFAULT_SEO.ogLocale,
        twitterCard: DEFAULT_SEO.twitterCard,
      })
      return
    }

    if (location.pathname === '/auditor/console') {
      applyPageSeo({
        title: t('seo.auditorLoginTitle'),
        description: t('seo.auditorLoginDescription'),
        noIndex: true,
        ogImage: resolveAbsoluteUrl(DEFAULT_SEO.ogImagePath),
      })
      return
    }

    if (location.pathname === '/admin/login') {
      applyPageSeo({
        title: t('seo.adminLoginTitle'),
        description: t('seo.adminLoginDescription'),
        noIndex: true,
        ogImage: resolveAbsoluteUrl(DEFAULT_SEO.ogImagePath),
      })
      return
    }
  }, [location.pathname, t, i18n.language])

  return null
}
