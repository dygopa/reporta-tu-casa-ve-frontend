import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  size?: 'md' | 'lg'
}

export function PrimaryButton({
  children,
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: PrimaryButtonProps) {
  const sizeClasses =
    size === 'lg' ? 'min-h-12 px-8 py-3 text-base' : 'min-h-11 px-6 py-2.5 text-sm'

  return (
    <button
      type={type}
      className={`inline-flex items-center cursor-pointer justify-center gap-2 rounded-lg bg-app-forest font-medium text-white transition-colors hover:bg-app-forest-hover focus-visible:ring-2 focus-visible:ring-app-focus/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${sizeClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
