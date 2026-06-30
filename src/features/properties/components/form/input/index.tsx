import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type BaseFormInputProps = {
  id: string
  label: string
  error?: string
  hint?: string
  variant?: 'light' | 'dark'
}

type TextInputProps = BaseFormInputProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> & {
    multiline?: false
  }

type TextareaInputProps = BaseFormInputProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'className'> & {
    multiline: true
  }

export type FormInputProps = TextInputProps | TextareaInputProps

function fieldClasses(variant: 'light' | 'dark'): string {
  if (variant === 'dark') {
    return 'min-h-12 w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/45 transition-colors outline-none focus:border-white/40 focus:ring-2 focus:ring-white/15 disabled:cursor-not-allowed disabled:opacity-50'
  }
  return 'min-h-12 w-full rounded-lg border border-app-border bg-app-input px-4 py-3 text-base text-app-text placeholder:text-app-muted transition-colors outline-none focus:border-app-focus focus:ring-2 focus:ring-app-focus/15 disabled:cursor-not-allowed disabled:opacity-50'
}

export function FormInput(props: FormInputProps) {
  const { id, label, error, hint, multiline, disabled, variant = 'light', ...rest } = props
  const errorId = error ? `${id}-error` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined
  const labelClass =
    variant === 'dark'
      ? 'text-sm font-medium text-white/90'
      : 'text-sm font-medium text-app-text'
  const hintClass = variant === 'dark' ? 'text-sm text-white/55' : 'text-sm text-app-muted'

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`${fieldClasses(variant)} min-h-32 resize-y`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={fieldClasses(variant)}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {hint ? <p id={hintId} className={hintClass}>{hint}</p> : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-app-warning">{error}</p>
      ) : null}
    </div>
  )
}
