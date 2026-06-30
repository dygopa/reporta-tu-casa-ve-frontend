import { Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'
import { FormInput } from '../../../properties/components/form/input'
import type { CreateAuditorPayload } from '../../../../shared/types/platform'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'

interface CreateAuditorModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateAuditorPayload) => Promise<unknown>
  isSubmitting: boolean
  error: string | null
}

export function CreateAuditorModal({
  open,
  onClose,
  onSubmit,
  isSubmitting,
  error,
}: CreateAuditorModalProps) {
  const { t } = useTranslation()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [temporaryPassword, setTemporaryPassword] = useState('')

  const handleClose = () => {
    if (isSubmitting) return
    setFullName('')
    setEmail('')
    setTemporaryPassword('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            type="button"
            aria-label={t('common.close')}
            className="absolute inset-0 bg-app-text/30 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-auditor-title"
            className="relative z-10 w-full max-w-md rounded-lg border border-app-border bg-app-surface p-6 shadow-xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 id="create-auditor-title" className="text-lg font-medium text-app-text">
                {t('admin.auditors.createTitle')}
              </h2>
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-app-border bg-white"
              >
                <X className="size-5" />
              </button>
            </div>
            <form
              className="flex flex-col gap-4"
              onSubmit={async (event) => {
                event.preventDefault()
                await onSubmit({ fullName, email, temporaryPassword })
                setFullName('')
                setEmail('')
                setTemporaryPassword('')
              }}
            >
              <FormInput
                id="auditor-full-name"
                label={t('admin.auditors.fullName')}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                disabled={isSubmitting}
                required
              />
              <FormInput
                id="auditor-email"
                label={t('admin.auditors.email')}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={isSubmitting}
                required
              />
              <FormInput
                id="auditor-password"
                label={t('admin.auditors.temporaryPassword')}
                type="password"
                value={temporaryPassword}
                onChange={(event) => setTemporaryPassword(event.target.value)}
                disabled={isSubmitting}
                hint={t('admin.auditors.passwordHint')}
                required
                minLength={8}
              />
              {error ? (
                <p role="alert" className="text-sm text-app-warning">{error}</p>
              ) : null}
              <PrimaryButton type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? <Loader2 className="size-5 animate-spin" /> : t('admin.auditors.createSubmit')}
              </PrimaryButton>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
