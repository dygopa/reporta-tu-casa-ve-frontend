import type { ReactNode } from 'react'

export type BentoCardVariant = 'default' | 'yellow' | 'purple' | 'blue' | 'dark'

const variantClasses: Record<BentoCardVariant, string> = {
  default: 'bg-white border-bento-border',
  yellow: 'bg-bento-yellow border-bento-yellow-border',
  purple: 'bg-bento-purple border-bento-purple-border',
  blue: 'bg-bento-blue border-bento-blue-border',
  dark: 'bg-bento-dark border-bento-dark text-white',
}

interface BentoCardProps {
  children: ReactNode
  variant?: BentoCardVariant
  className?: string
}

export function BentoCard({ children, variant = 'default', className = '' }: BentoCardProps) {
  return (
    <div
      className={`rounded-lg border-2 p-6 shadow-sm ${variantClasses[variant]} ${className}`}
    >
      {children}
    </div>
  )
}
