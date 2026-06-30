import { Link, useLocation } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'

export interface SidebarNavItem {
  to: string
  label: string
  icon: LucideIcon
}

interface AppSidebarProps {
  brand: string
  subtitle?: string
  items: SidebarNavItem[]
  onLogout: () => void
  logoutLabel: string
}

export function AppSidebar({ brand, subtitle, items, onLogout, logoutLabel }: AppSidebarProps) {
  const location = useLocation()

  return (
    <aside className="flex w-20 shrink-0 flex-col bg-bento-sidebar md:w-64">
      <div className="border-b border-white/10 px-4 py-6">
        <p className="hidden truncate text-lg font-extrabold text-white md:block">{brand}</p>
        <p className="truncate text-center text-lg font-extrabold text-white md:hidden">HM</p>
        {subtitle ? (
          <p className="mt-1 hidden truncate text-xs text-white/60 md:block">{subtitle}</p>
        ) : null}
      </div>
      <nav className="flex flex-1 flex-col gap-2 p-3" aria-label={brand}>
        {items.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              title={label}
              className={`flex min-h-12 items-center justify-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors md:justify-start ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="size-5 shrink-0 stroke-[1.5]" aria-hidden />
              <span className="hidden md:inline">{label}</span>
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-12 w-full items-center justify-center rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white md:justify-start"
        >
          {logoutLabel}
        </button>
      </div>
    </aside>
  )
}
