import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { registerSessionExpiredListener } from '../../api/session-expiry'

export function SessionExpiryHandler() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { t } = useTranslation()

  useEffect(() => {
    return registerSessionExpiredListener(({ role }) => {
      queryClient.clear()
      window.alert(t('errors.sessionExpiredInactivity'))

      if (role === 'CITIZEN') {
        navigate('/citizen/login', { replace: true })
        return
      }

      if (role === 'ADMIN') {
        navigate('/admin/login', { replace: true })
        return
      }

      navigate('/auditor/console', { replace: true })
    })
  }, [navigate, queryClient, t])

  return null
}
