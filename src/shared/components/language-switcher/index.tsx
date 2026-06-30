import { useTranslation } from 'react-i18next'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const isEs = !i18n.language.startsWith('en')

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      className="inline-flex items-center gap-1 text-sm font-medium text-app-muted"
    >
      <button
        type="button"
        onClick={() => void i18n.changeLanguage('es')}
        aria-pressed={isEs}
        className={`rounded-lg px-2 py-1 transition-colors ${
          isEs ? 'font-semibold text-app-forest' : 'hover:text-app-text'
        }`}
      >
        ES
      </button>
      <span aria-hidden className="text-app-border">
        |
      </span>
      <button
        type="button"
        onClick={() => void i18n.changeLanguage('en')}
        aria-pressed={!isEs}
        className={`rounded-lg px-2 py-1 transition-colors ${
          !isEs ? 'font-semibold text-app-forest' : 'hover:text-app-text'
        }`}
      >
        EN
      </button>
    </div>
  )
}
