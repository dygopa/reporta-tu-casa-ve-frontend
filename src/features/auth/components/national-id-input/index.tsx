import type { InputHTMLAttributes } from 'react'
import { useTranslation } from 'react-i18next'
import { stripNationalIdDigits } from '../../../../shared/utils/citizen-identifier'

interface NationalIdInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange'> {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
}

export function NationalIdInput({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  disabled,
}: NationalIdInputProps) {
  const { t } = useTranslation()
  const errorId = error ? `${id}-error` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-app-text">
        {label}
      </label>
      <div className="flex overflow-hidden rounded-lg border border-app-border bg-app-input focus-within:border-app-focus focus-within:ring-2 focus-within:ring-app-focus/15">
        <span className="inline-flex min-h-12 items-center border-r border-app-border bg-white px-4 text-sm font-semibold text-app-muted">
          V-
        </span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          placeholder={t('auth.citizen.nationalIdDigitsPlaceholder')}
          value={value}
          onChange={(event) => onChange(stripNationalIdDigits(event.target.value))}
          className="min-h-12 w-full bg-transparent px-4 py-3 text-base text-app-text placeholder:text-app-muted outline-none disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
      {hint ? <p id={hintId} className="text-sm text-app-muted">{hint}</p> : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-app-warning">
          {error}
        </p>
      ) : null}
    </div>
  )
}
