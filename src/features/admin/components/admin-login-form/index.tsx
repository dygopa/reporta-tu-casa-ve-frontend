import { Loader2, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FloatingShell } from '../../../../shared/components/layout/floating-shell'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { FormInput } from '../../../properties/components/form/input'
import { useAdminAuth } from '../../hooks/useAdminAuth'

export function AdminLoginForm() {
  const { t } = useTranslation()
  const { login, isLoggingIn, loginError } = useAdminAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <FloatingShell
      header={
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-app-forest">
          <ShieldCheck className="size-4" />
          {t('admin.login.badge')}
        </div>
      }
    >
      <div className="mx-auto flex w-full max-w-md flex-col px-5 py-8 md:px-10 md:py-12">
        <div className="rounded-lg bg-app-forest p-8 text-white shadow-lg">
          <header className="mb-6 flex flex-col gap-2">
            <h1 className="text-2xl font-medium">{t('admin.login.title')}</h1>
            <p className="text-sm text-white/70">{t('admin.login.subtitle')}</p>
          </header>
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              login({ email, password })
            }}
          >
            <FormInput
              id="admin-email"
              label={t('admin.login.email')}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isLoggingIn}
              variant="dark"
            />
            <FormInput
              id="admin-password"
              label={t('admin.login.password')}
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={isLoggingIn}
              variant="dark"
            />
            {loginError ? (
              <p role="alert" className="text-sm text-app-warning-soft">{loginError}</p>
            ) : null}
            <PrimaryButton type="submit" disabled={isLoggingIn} className="w-full bg-white text-app-forest! hover:bg-white/90">
              {isLoggingIn ? <Loader2 className="size-5 animate-spin" /> : t('admin.login.submit')}
            </PrimaryButton>
          </form>
        </div>
      </div>
    </FloatingShell>
  )
}
