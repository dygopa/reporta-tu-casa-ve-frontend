import type { ReactNode } from 'react'
import { AppCreditFooter } from '../app-credit-footer'

interface FloatingShellProps {
  children: ReactNode
  header?: ReactNode
  footer?: boolean
  className?: string
}

export function FloatingShell({
  children,
  header,
  footer = false,
  className = '',
}: FloatingShellProps) {
  return (
    <div
      className={`flex h-screen w-screen flex-col overflow-hidden bg-zinc-100 ${className}`}
    >
      <div className="flex w-full items-center justify-center border-b border-app-border bg-white px-5 py-4 md:px-8">
        {header}
      </div>
      <div className="relative h-full w-full flex-1 overflow-auto">{children}</div>
      {footer ? (
        <div className="border-t border-app-border bg-white px-5 py-3 md:px-8">
          <AppCreditFooter />
        </div>
      ) : null}
    </div>
  )
}
