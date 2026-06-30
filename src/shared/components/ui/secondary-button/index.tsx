import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  size?: 'md' | 'lg'
}

export function SecondaryButton({
  children,
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: SecondaryButtonProps) {
  const sizeClasses =
    size === 'lg' ? 'min-h-12 px-8 py-3 text-base' : 'min-h-11 px-6 py-2.5 text-sm'

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-app-sand font-semibold text-app-sand-text transition-colors hover:bg-app-sand-hover focus-visible:ring-2 focus-visible:ring-app-border focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${sizeClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
