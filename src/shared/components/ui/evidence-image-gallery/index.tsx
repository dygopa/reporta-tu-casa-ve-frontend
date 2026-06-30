import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ImagePreviewModal } from '../image-preview-modal'

interface EvidenceImageGalleryProps {
  urls: string[]
  gridClassName?: string
  thumbnailClassName?: string
}

export function EvidenceImageGallery({
  urls,
  gridClassName = 'grid grid-cols-2 gap-3 sm:grid-cols-3',
  thumbnailClassName = 'aspect-square w-full object-cover',
}: EvidenceImageGalleryProps) {
  const { t } = useTranslation()
  const [preview, setPreview] = useState<{ url: string; alt: string } | null>(null)

  return (
    <>
      <div className={gridClassName}>
        {urls.map((url, index) => {
          const alt = t('property.evidence.previewAlt', { index: index + 1 })

          return (
            <button
              key={`${url}-${index}`}
              type="button"
              onClick={() => setPreview({ url, alt })}
              aria-label={t('property.evidence.expandImage', { index: index + 1 })}
              className="block overflow-hidden rounded-lg border border-app-border transition-shadow hover:shadow-md focus-visible:ring-2 focus-visible:ring-app-focus focus-visible:outline-none"
            >
              <img
                src={url}
                alt={alt}
                loading="lazy"
                className={thumbnailClassName}
              />
            </button>
          )
        })}
      </div>

      <ImagePreviewModal
        isOpen={preview !== null}
        imageUrl={preview?.url ?? null}
        alt={preview?.alt ?? ''}
        onClose={() => setPreview(null)}
      />
    </>
  )
}
