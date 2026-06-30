export interface PageSeoConfig {
  title: string
  description: string
  keywords?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  ogType?: string
  ogLocale?: string
  twitterCard?: 'summary' | 'summary_large_image'
  noIndex?: boolean
  canonicalPath?: string
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  if (!content) return

  const selector = `meta[${attribute}="${key}"]`
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.content = content
}

function upsertLinkTag(rel: string, href: string): void {
  if (!href) return

  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)

  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }

  element.href = href
}

/** Updates document title and meta tags for SPA routes (native API, no helmet dependency). */
export function applyPageSeo(config: PageSeoConfig): void {
  document.title = config.title

  upsertMetaTag('name', 'description', config.description)

  if (config.keywords) {
    upsertMetaTag('name', 'keywords', config.keywords)
  }

  upsertMetaTag('name', 'robots', config.noIndex ? 'noindex, nofollow' : 'index, follow')

  const ogTitle = config.ogTitle ?? config.title
  const ogDescription = config.ogDescription ?? config.description

  upsertMetaTag('property', 'og:title', ogTitle)
  upsertMetaTag('property', 'og:description', ogDescription)
  upsertMetaTag('property', 'og:type', config.ogType ?? 'website')
  upsertMetaTag('property', 'og:locale', config.ogLocale ?? 'es_VE')

  if (config.ogImage) {
    upsertMetaTag('property', 'og:image', config.ogImage)
    upsertMetaTag('property', 'og:image:alt', ogTitle)
  }

  if (config.canonicalPath) {
    upsertLinkTag('canonical', config.canonicalPath)
    upsertMetaTag('property', 'og:url', config.canonicalPath)
  }

  const twitterCard = config.twitterCard ?? 'summary_large_image'
  upsertMetaTag('name', 'twitter:card', twitterCard)
  upsertMetaTag('name', 'twitter:title', ogTitle)
  upsertMetaTag('name', 'twitter:description', ogDescription)

  if (config.ogImage) {
    upsertMetaTag('name', 'twitter:image', config.ogImage)
  }
}

export function resetPageSeoToDefaults(defaults: PageSeoConfig): void {
  applyPageSeo(defaults)
}
