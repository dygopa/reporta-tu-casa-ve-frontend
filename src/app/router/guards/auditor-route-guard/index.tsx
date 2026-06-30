import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { clearAuditorToken, getAuditorToken } from '../../../../shared/utils/auth-storage'
import { isSessionActive } from '../../../../shared/utils/jwt-session'

export function AuditorRouteGuard() {
  const location = useLocation()
  const token = getAuditorToken()
  const isActive = isSessionActive(token, 'AUDITOR')

  useEffect(() => {
    if (token && !isActive) {
      clearAuditorToken()
    }
  }, [token, isActive])

  if (!isActive) {
    return (
      <Navigate
        to="/auditor/console"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}
