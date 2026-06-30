import { Outlet } from 'react-router-dom'
import { FloatingShell } from '../../../shared/components/layout/floating-shell'
import CitizenNavbar from '../../../shared/components/citizen/navbar'

export function CitizenLayout() {
  return (
    <FloatingShell
      header={<CitizenNavbar />}
      footer
    >
      <Outlet />
    </FloatingShell>
  )
}
