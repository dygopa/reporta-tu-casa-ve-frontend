import { ImagePlus, Loader2, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { ACCEPTED_IMAGE_TYPES, MAX_EVIDENCE_IMAGES } from '../../../../shared/constants/platform'

export interface ImageUploaderProps {
  label: string
  description: string
  images: File[]
  minRequired: number
  maxAllowed?: number
  error?: string
  disabled?: boolean
  onAdd: (files: File[]) => void
  onRemove: (index: number) => void
}

interface ImagePreview {
  file: File
  url: string
}

function isAcceptedImage(file: File): boolean {
  return ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])
}

export function ImageUploader({
  label,
  description,
  images,
  minRequired,
  maxAllowed = MAX_EVIDENCE_IMAGES,
  error,
  disabled = false,
  onAdd,
  onRemove,
}: ImageUploaderProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  const previews = useMemo<ImagePreview[]>(
    () => images.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [images],
  )

  useEffect(() => () => previews.forEach((preview) => URL.revokeObjectURL(preview.url)), [previews])

  const remainingSlots = maxAllowed - images.length
  const isFull = remainingSlots <= 0

  const processFiles = useCallback(
    (fileList: FileList | File[]) => {
      if (disabled) return
      const incoming = Array.from(fileList)
      const validFiles = incoming.filter(isAcceptedImage)
      if (incoming.length - validFiles.length > 0) {
        setLocalError(t('property.evidence.invalidType'))
      } else {
        setLocalError(null)
      }
      if (!validFiles.length) return
      const filesToAdd = validFiles.slice(0, remainingSlots)
      onAdd(filesToAdd)
    },
    [disabled, onAdd, remainingSlots, t],
  )

  const feedbackMessage = error ?? localError
  const imagesNeeded = Math.max(minRequired - images.length, 0)
  const remainingText =
    imagesNeeded > 0
      ? t('property.evidence.missing', { count: imagesNeeded })
      : t('property.evidence.requirementMet')

  return (
    <section className="flex w-full flex-col gap-3">
      <div>
        <h2 className="text-sm font-semibold text-app-text">{label}</h2>
        <p className="text-sm text-app-muted">{description}</p>
      </div>
      <button
        type="button"
        disabled={disabled || isFull}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event: DragEvent<HTMLButtonElement>) => { event.preventDefault(); if (!disabled && !isFull) setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event: DragEvent<HTMLButtonElement>) => {
          event.preventDefault()
          setIsDragging(false)
          if (!disabled && !isFull && event.dataTransfer.files.length) processFiles(event.dataTransfer.files)
        }}
        className={`flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-5 text-center transition-colors focus-visible:ring-2 focus-visible:ring-app-focus/30 disabled:cursor-not-allowed disabled:opacity-50 ${isDragging ? 'border-app-focus bg-app-focus-soft' : 'border-app-border bg-app-input hover:border-app-focus'}`}
      >
        {disabled ? <Loader2 className="size-7 animate-spin text-app-muted" /> : <ImagePlus className="size-7 text-app-forest" />}
        <span className="text-base font-semibold text-app-text">
          {isFull ? t('property.evidence.limitReached') : t('property.evidence.tapOrDrag')}
        </span>
        <span className="text-sm text-app-muted">
          {t('property.evidence.countProgress', {
            current: images.length,
            max: maxAllowed,
            remaining: remainingText,
          })}
        </span>
      </button>
      <input ref={inputRef} type="file" accept={ACCEPTED_IMAGE_TYPES.join(',')} multiple className="sr-only" disabled={disabled || isFull} onChange={(event: ChangeEvent<HTMLInputElement>) => { if (event.target.files) { processFiles(event.target.files); event.target.value = '' } }} />
      {previews.length ? (
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {previews.map((preview, index) => (
            <li key={`${preview.file.name}-${preview.file.lastModified}-${index}`} className="relative aspect-square overflow-hidden rounded-lg border border-app-border">
              <img src={preview.url} alt={t('property.evidence.previewAlt', { index: index + 1 })} className="h-full w-full object-cover" />
              <button type="button" disabled={disabled} onClick={() => onRemove(index)} aria-label={t('property.evidence.removeImage', { index: index + 1 })} className="absolute top-2 right-2 inline-flex min-h-12 min-w-12 items-center justify-center rounded-full bg-white/90 text-app-text hover:bg-white focus-visible:ring-2 focus-visible:ring-app-focus disabled:opacity-50">
                <X className="size-5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {feedbackMessage ? <p role="alert" className="text-sm font-medium text-app-warning">{feedbackMessage}</p> : null}
    </section>
  )
}
