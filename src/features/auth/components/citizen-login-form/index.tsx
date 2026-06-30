import { Loader2, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { FloatingShell } from '../../../../shared/components/layout/floating-shell'
import { FadeSlideIn } from '../../../../shared/components/ui/fade-slide-in'
import { SEO } from '../../../../shared/components/seo'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { SecondaryButton } from '../../../../shared/components/ui/secondary-button'
import {
  detectIdentifierKind,
  isValidIdentifier,
  normalizeIdentifierForApi,
  normalizeNationalId,
  normalizePhone,
  stripNationalIdDigits,
  stripPhoneDigits,
} from '../../../../shared/utils/citizen-identifier'
import { FormInput } from '../../../properties/components/form/input'
import { NationalIdInput } from '../national-id-input'
import { useCitizenAuth } from '../../hooks/authentication/useCitizenAuth'

type AccessPhase = 'identify' | 'register'

export function CitizenLoginForm() {
  const { t } = useTranslation()
  const {
    identifyCitizen,
    isIdentifying,
    identifyError,
    isCitizenNotFound,
    resetIdentify,
    registerCitizen,
    isRegistering,
    registerError,
  } = useCitizenAuth()

  const [phase, setPhase] = useState<AccessPhase>('identify')
  const [identifier, setIdentifier] = useState('')
  const [identifierError, setIdentifierError] = useState<string | null>(null)
  const [fullName, setFullName] = useState('')
  const [nationalIdDigits, setNationalIdDigits] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (!isCitizenNotFound) return

    const kind = detectIdentifierKind(identifier)
    if (kind === 'nationalId') {
      setNationalIdDigits(stripNationalIdDigits(identifier))
      setPhone('')
    } else if (kind === 'phone') {
      setPhone(stripPhoneDigits(identifier))
      setNationalIdDigits('')
    }
    setPhase('register')
    resetIdentify()
  }, [identifier, isCitizenNotFound, resetIdentify])

  const isBusy = isIdentifying || isRegistering
  const displayError = phase === 'identify' ? identifyError ?? identifierError : registerError

  const handleIdentify = () => {
    setIdentifierError(null)
    resetIdentify()

    if (!identifier.trim()) {
      setIdentifierError(t('auth.citizen.identifierRequired'))
      return
    }

    if (!isValidIdentifier(identifier)) {
      setIdentifierError(t('auth.citizen.identifierInvalid'))
      return
    }

    identifyCitizen(normalizeIdentifierForApi(identifier))
  }

  const handleRegister = () => {
    const resolvedNationalId = normalizeNationalId(nationalIdDigits)
    const resolvedPhone = normalizePhone(phone)

    registerCitizen({
      fullName,
      nationalId: resolvedNationalId,
      phone: resolvedPhone,
    })
  }

  const handleBackToIdentify = () => {
    setPhase('identify')
    setFullName('')
    setNationalIdDigits('')
    setIdentifierError(null)
    resetIdentify()
  }

  const missingFieldKind = detectIdentifierKind(identifier)
  const canRegister =
    fullName.trim().length > 0 &&
    (missingFieldKind === 'phone'
      ? nationalIdDigits.length >= 6
      : stripPhoneDigits(phone).replace(/\D/g, '').length >= 10)

  return (
    <FloatingShell
      footer
      header={
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-app-forest">
          <ShieldCheck className="size-4" aria-hidden="true" />
          {t('auth.citizen.badge')}
        </div>
      }
    >
      <SEO
        title={
          phase === 'identify' ? t('seo.citizenLoginTitle') : t('seo.citizenRegisterTitle')
        }
        description={
          phase === 'identify'
            ? t('seo.citizenLoginDescription')
            : t('seo.citizenRegisterDescription')
        }
        canonicalPath="/citizen/login"
      />

      <main className="mx-auto flex w-full max-w-lg flex-col gap-6 px-5 py-8 md:px-10 md:py-12">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-medium text-app-text">{t('seo.platformTitle')}</h1>
          <p className="text-base text-app-muted">{t('seo.platformTagline')}</p>
        </header>

        <section aria-labelledby="citizen-access-heading" className="flex flex-col gap-3">
          <h2 id="citizen-access-heading" className="text-xl font-semibold text-app-text">
            {phase === 'identify' ? t('auth.citizen.title') : t('auth.citizen.registerTitle')}
          </h2>
          <p className="text-sm text-app-muted">
            {phase === 'identify' ? t('auth.citizen.subtitle') : t('auth.citizen.registerSubtitle')}
          </p>
        </section>

        <form
          className="flex flex-col gap-5 rounded-lg border border-app-border bg-app-surface p-6 md:p-8"
          aria-labelledby="citizen-access-heading"
          onSubmit={(event) => {
            event.preventDefault()
            if (phase === 'identify') {
              handleIdentify()
              return
            }
            handleRegister()
          }}
        >
          <AnimatePresence mode="wait">
            {phase === 'identify' ? (
              <FadeSlideIn key="identify-fields" className="flex flex-col gap-5">
                <FormInput
                  id="citizen-identifier"
                  label={t('auth.citizen.identifier')}
                  name="identifier"
                  placeholder={t('auth.citizen.identifierPlaceholder')}
                  value={identifier}
                  onChange={(event) => {
                    setIdentifier(event.target.value)
                    setIdentifierError(null)
                  }}
                  disabled={isBusy}
                  autoComplete="username"
                  hint={t('auth.citizen.identifierHint')}
                />
              </FadeSlideIn>
            ) : (
              <FadeSlideIn key="register-fields" className="flex flex-col gap-5">
                <FormInput
                  id="full-name"
                  label={t('auth.citizen.fullName')}
                  name="fullName"
                  placeholder={t('auth.citizen.fullNamePlaceholder')}
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  disabled={isBusy}
                  autoComplete="name"
                />
                {missingFieldKind === 'phone' ? (
                  <NationalIdInput
                    id="national-id"
                    label={t('auth.citizen.nationalId')}
                    value={nationalIdDigits}
                    onChange={setNationalIdDigits}
                    disabled={isBusy}
                  />
                ) : (
                  <FormInput
                    id="phone"
                    label={t('auth.citizen.phone')}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder={t('auth.citizen.phonePlaceholder')}
                    value={phone}
                    onChange={(event) => setPhone(stripPhoneDigits(event.target.value))}
                    disabled={isBusy}
                    autoComplete="tel"
                  />
                )}
                <p className="rounded-lg bg-app-input px-4 py-3 text-sm text-app-muted">
                  {missingFieldKind === 'phone'
                    ? t('auth.citizen.confirmedPhone', {
                        value: phone || normalizePhone(identifier),
                      })
                    : t('auth.citizen.confirmedNationalId', {
                        value: normalizeNationalId(nationalIdDigits || identifier),
                      })}
                </p>
              </FadeSlideIn>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {displayError ? (
              <FadeSlideIn key="auth-error">
                <p
                  role="alert"
                  className="rounded-lg border border-app-warning/30 bg-app-warning-soft px-4 py-3 text-sm text-app-warning"
                >
                  {displayError}
                </p>
              </FadeSlideIn>
            ) : null}
          </AnimatePresence>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {phase === 'register' ? (
              <SecondaryButton
                type="button"
                onClick={handleBackToIdentify}
                disabled={isBusy}
                className="w-full sm:w-auto"
              >
                {t('auth.citizen.backToIdentify')}
              </SecondaryButton>
            ) : (
              <span className="hidden sm:block" />
            )}
            <PrimaryButton
              type="submit"
              size="lg"
              disabled={isBusy || (phase === 'register' && !canRegister)}
              className="w-full sm:w-auto"
            >
              {isBusy ? (
                <>
                  <Loader2 className="size-6 animate-spin" />
                  {phase === 'identify'
                    ? t('auth.citizen.identifying')
                    : t('auth.citizen.submitting')}
                </>
              ) : phase === 'identify' ? (
                t('auth.citizen.continue')
              ) : (
                t('auth.citizen.createAccount')
              )}
            </PrimaryButton>
          </div>
        </form>

        <section aria-labelledby="platform-info-heading" className="rounded-lg border border-app-border bg-app-surface p-5">
          <h3 id="platform-info-heading" className="text-sm font-semibold text-app-text">
            {t('seo.howItWorksTitle')}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-app-muted">{t('seo.howItWorksText')}</p>
        </section>
      </main>
    </FloatingShell>
  )
}
