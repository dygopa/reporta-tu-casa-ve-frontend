import { useTranslation } from 'react-i18next'

export function AppCreditFooter() {
  const { t } = useTranslation()

  return (
    <p className="text-center text-xs text-slate-400 md:text-sm">
      {t('common.creditFooter')}
    </p>
  )
}
