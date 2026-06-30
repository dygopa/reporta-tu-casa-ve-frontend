import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { clearCitizenToken, getCitizenToken } from '../../../../shared/utils/auth-storage'
import { isSessionActive } from '../../../../shared/utils/jwt-session'

export function CitizenRouteGuard() {
  const location = useLocation()
  const token = getCitizenToken()
  const isActive = isSessionActive(token, 'CITIZEN')

  useEffect(() => {
    if (token && !isActive) {
      clearCitizenToken()
    }
  }, [token, isActive])

  if (!isActive) {
    return (
      <Navigate
        to="/citizen/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}
