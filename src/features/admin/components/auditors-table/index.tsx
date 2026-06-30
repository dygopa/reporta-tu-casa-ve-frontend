import { Loader2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import type { AdminAuditorSummary } from '../../../../shared/types/platform'
import type { CreateAuditorPayload } from '../../../../shared/types/platform'
import { CreateAuditorModal } from '../create-auditor-modal'

interface AuditorsTableProps {
  auditors: AdminAuditorSummary[]
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  onCreate: (payload: CreateAuditorPayload) => Promise<unknown>
  isCreating: boolean
  createError: string | null
  onToggle: (auditorId: string) => void
  isToggling: boolean
}

export function AuditorsTable({
  auditors,
  isLoading,
  isError,
  onRetry,
  onCreate,
  isCreating,
  createError,
  onToggle,
  isToggling,
}: AuditorsTableProps) {
  const { t } = useTranslation()
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border border-app-border bg-app-surface p-6"
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-medium text-app-text">{t('admin.auditors.title')}</h2>
          <p className="mt-1 text-sm text-app-muted">{t('admin.auditors.subtitle')}</p>
        </div>
        <PrimaryButton type="button" onClick={() => setModalOpen(true)}>
          <UserPlus className="size-5" />
          {t('admin.auditors.createButton')}
        </PrimaryButton>
      </div>

      {isLoading ? (
        <div className="flex min-h-40 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-app-muted" />
        </div>
      ) : isError ? (
        <button
          type="button"
          onClick={onRetry}
          className="min-h-12 rounded-lg border border-app-border bg-white px-4 py-3 font-semibold"
        >
          {t('common.retryLoad')}
        </button>
      ) : (
        <div className="overflow-auto rounded-lg border border-app-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-app-input">
              <tr className="border-b border-app-border text-app-muted">
                <th className="px-4 py-3 font-semibold">{t('admin.auditors.fullName')}</th>
                <th className="px-4 py-3 font-semibold">{t('admin.auditors.email')}</th>
                <th className="px-4 py-3 font-semibold">{t('admin.auditors.organization')}</th>
                <th className="px-4 py-3 font-semibold">{t('common.status')}</th>
                <th className="px-4 py-3 font-semibold">{t('common.action')}</th>
              </tr>
            </thead>
            <tbody>
              {auditors.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-app-muted">
                    {t('admin.auditors.empty')}
                  </td>
                </tr>
              ) : (
                auditors.map((auditor) => (
                  <tr key={auditor.id} className="border-b border-app-border/60 hover:bg-app-bg/40">
                    <td className="px-4 py-3 font-medium text-app-text">
                      {auditor.fullName ?? t('common.notAvailable')}
                    </td>
                    <td className="px-4 py-3 text-app-text">{auditor.email}</td>
                    <td className="px-4 py-3 text-app-muted">{auditor.organizationName}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-800">
                        <span
                          className={`size-2 rounded-full ${auditor.isActive ? 'bg-emerald-500' : 'bg-slate-400'}`}
                          aria-hidden
                        />
                        {auditor.isActive ? t('admin.auditors.active') : t('admin.auditors.inactive')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={isToggling}
                        onClick={() => onToggle(auditor.id)}
                        className="min-h-10 rounded-lg border border-app-border bg-white px-3 py-2 text-sm font-semibold hover:border-app-forest disabled:opacity-50"
                      >
                        {auditor.isActive ? t('admin.auditors.disable') : t('admin.auditors.enable')}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <CreateAuditorModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={async (payload) => {
          await onCreate(payload)
          setModalOpen(false)
        }}
        isSubmitting={isCreating}
        error={createError}
      />
    </motion.section>
  )
}
