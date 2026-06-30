import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { AuditorRole } from '../../../../shared/types/platform'
import { PrimaryButton } from '../../../../shared/components/ui/primary-button'
import { FormInput } from '../../../properties/components/form/input'
import { useAuditorAuth } from '../../../auth/hooks/authentication/useAuditorAuth'

const AUDITOR_ROLES: AuditorRole[] = ['ONG', 'CIVIL_PROTECTION', 'PRIVATE_BUILDER', 'INDEPENDENT_ENGINEER']

export function AuditorProfileForm() {
  const { t } = useTranslation()
  const { profile, isProfileLoading, updateProfile, isUpdatingProfile } = useAuditorAuth()
  const [organizationName, setOrganizationName] = useState(profile?.organizationName ?? '')
  const [auditorRole, setAuditorRole] = useState<AuditorRole>(profile?.auditorRole ?? 'ONG')
  const [fullName, setFullName] = useState(profile?.fullName ?? '')
  const [isDirty, setIsDirty] = useState(false)

  if (isProfileLoading) {
    return <Loader2 className="size-8 animate-spin text-app-muted" />
  }

  const displayOrganization = isDirty ? organizationName : (profile?.organizationName ?? organizationName)
  const displayRole = isDirty ? auditorRole : (profile?.auditorRole ?? auditorRole)
  const displayFullName = isDirty ? fullName : (profile?.fullName ?? fullName)

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-lg border border-app-border bg-app-surface p-6 md:p-8">
        <h1 className="mb-4 text-2xl font-medium text-app-text">{t('auditor.profile.title')}</h1>
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            updateProfile({
              organizationName: displayOrganization,
              auditorRole: displayRole,
              fullName: displayFullName || undefined,
            })
            setIsDirty(false)
          }}
        >
          <FormInput
            id="organization-name"
            label={t('auditor.profile.organization')}
            value={displayOrganization}
            onChange={(event) => {
              setOrganizationName(event.target.value)
              setIsDirty(true)
            }}
            disabled={isUpdatingProfile}
          />
          <label className="flex flex-col gap-2 text-sm font-medium text-app-text">
            {t('auditor.profile.role')}
            <select
              value={displayRole}
              onChange={(event) => {
                setAuditorRole(event.target.value as AuditorRole)
                setIsDirty(true)
              }}
              disabled={isUpdatingProfile}
              className="min-h-12 rounded-lg border border-app-border bg-app-input px-4 py-3 text-base text-app-text"
            >
              {AUDITOR_ROLES.map((role) => (
                <option key={role} value={role}>
                  {t(`auditor.roles.${role}`)}
                </option>
              ))}
            </select>
          </label>
          <FormInput
            id="auditor-full-name"
            label={t('auditor.profile.fullName')}
            value={displayFullName}
            onChange={(event) => {
              setFullName(event.target.value)
              setIsDirty(true)
            }}
            disabled={isUpdatingProfile}
          />
          <PrimaryButton type="submit" disabled={isUpdatingProfile}>
            {isUpdatingProfile ? t('auditor.profile.saving') : t('auditor.profile.save')}
          </PrimaryButton>
        </form>
      </div>
    </div>
  )
}
