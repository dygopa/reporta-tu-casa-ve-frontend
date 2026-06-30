import { ClipboardCheck, UserCircle } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuditorAuth } from '../../../features/auth/hooks/authentication/useAuditorAuth'
import { FloatingShell } from '../../../shared/components/layout/floating-shell'
import { LanguageSwitcher } from '../../../shared/components/language-switcher'

export function AuditorLayout() {
  const { logout, profile } = useAuditorAuth()
  const { t } = useTranslation()
  const location = useLocation()

  const navItems = [
    { to: '/auditor/dashboard', label: t('nav.inspections'), icon: ClipboardCheck },
    { to: '/auditor/profile', label: t('nav.profile'), icon: UserCircle },
  ]

  const subtitle = profile
    ? `${profile.organizationName}${t('common.separator')}${t(`auditor.roles.${profile.auditorRole}`)}`
    : undefined

  return (
    <FloatingShell
      header={
        <div className="w-full flex flex-wrap items-center justify-between gap-4">
          <div className='w-fit flex flex-col justify-center items-start'>
            <p className="text-lg font-medium text-app-text">{t('common.appNameAuditor')}</p>
            {subtitle ? <p className="text-xs text-app-muted">{subtitle}</p> : null}
          </div>
          <div className="w-fit flex justify-center items-center relative gap-2">
            <nav className="flex flex-wrap items-center gap-1" aria-label={t('common.appNameAuditor')}>
              {navItems.map(({ to, label, icon: Icon }) => {
                const isActive = location.pathname === to
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                        ? 'bg-app-forest text-white'
                        : 'text-app-muted hover:bg-app-surface hover:text-app-text'
                      }`}
                  >
                    <Icon className="size-4" aria-hidden />
                    <span>{label}</span>
                  </Link>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={logout}
              className="ml-auto rounded-lg px-3 py-2 text-sm font-medium text-app-muted hover:bg-app-surface hover:text-app-text sm:ml-0"
            >
              {t('common.logout')}
            </button>
            <LanguageSwitcher />
          </div>
        </div>
      }
    >
      <div className="px-5 py-6 md:px-10 md:py-8">
        <Outlet />
      </div>
    </FloatingShell>
  )
}
