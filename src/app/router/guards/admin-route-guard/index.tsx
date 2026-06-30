import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { clearAdminToken, getAdminToken } from '../../../../shared/utils/auth-storage'
import { isSessionActive } from '../../../../shared/utils/jwt-session'

export function AdminRouteGuard() {
  const location = useLocation()
  const token = getAdminToken()
  const isActive = isSessionActive(token, 'ADMIN')

  useEffect(() => {
    if (token && !isActive) {
      clearAdminToken()
    }
  }, [token, isActive])

  if (!isActive) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}
