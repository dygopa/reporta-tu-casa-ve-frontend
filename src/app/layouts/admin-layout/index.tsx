import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FloatingShell } from '../../../shared/components/layout/floating-shell'
import { LanguageSwitcher } from '../../../shared/components/language-switcher'
import { useAdminAuth } from '../../../features/admin/hooks/useAdminAuth'

export function AdminLayout() {
  const { t } = useTranslation()
  const { logout } = useAdminAuth()

  return (
    <FloatingShell
      header={
        <div className="flex w-full items-center justify-between gap-4">
          <p className="text-lg font-medium text-app-text">{t('admin.layout.title')}</p>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={logout}
              className="rounded-lg px-3 py-2 text-sm font-medium text-app-muted hover:bg-app-surface hover:text-app-text"
            >
              {t('common.logout')}
            </button>
          </div>
        </div>
      }
    >
      <Outlet />
    </FloatingShell>
  )
}
