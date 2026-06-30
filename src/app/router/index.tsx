import { Navigate, Route, Routes } from 'react-router-dom'
import { CitizenLayout } from '../layouts/citizen-layout'
import { AuditorLayout } from '../layouts/auditor-layout'
import { AdminLayout } from '../layouts/admin-layout'
import { CitizenRouteGuard } from './guards/citizen-route-guard'
import { AuditorRouteGuard } from './guards/auditor-route-guard'
import { AdminRouteGuard } from './guards/admin-route-guard'
import { CitizenLoginForm } from '../../features/auth/components/citizen-login-form'
import { AuditorLoginForm } from '../../features/auth/components/auditor-login-form'
import { AdminLoginForm } from '../../features/admin/components/admin-login-form'
import { PropertyRegistrationForm } from '../../features/properties/components/property-registration-form'
import { PropertyStatusDashboard } from '../../features/properties/components/property-status-dashboard'
import { PropertyDetailView } from '../../features/properties/components/property-detail-view'
import { PropertyEditForm } from '../../features/properties/components/property-edit-form'
import { InspectionDashboard } from '../../features/auditor/components/inspection-dashboard'
import { AuditorProfileForm } from '../../features/auditor/components/auditor-profile-form'
import { AdminDashboard } from '../../features/admin/components/admin-dashboard'
import { PropertyDetailRedirect } from './property-detail-redirect'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/citizen/login" replace />} />
      <Route path="/dashboard" element={<Navigate to="/citizen/dashboard" replace />} />
      <Route path="/citizen/login" element={<CitizenLoginForm />} />
      <Route element={<CitizenRouteGuard />}>
        <Route element={<CitizenLayout />}>
          <Route path="/citizen/dashboard" element={<PropertyStatusDashboard />} />
          <Route path="/citizen/register" element={<PropertyRegistrationForm />} />
          <Route path="/citizen/properties/:id" element={<PropertyDetailView />} />
          <Route path="/citizen/properties/:id/edit" element={<PropertyEditForm />} />
          <Route path="/properties/:id" element={<PropertyDetailRedirect />} />
        </Route>
      </Route>
      <Route path="/auditor/console" element={<AuditorLoginForm />} />
      <Route element={<AuditorRouteGuard />}>
        <Route element={<AuditorLayout />}>
          <Route path="/auditor/dashboard" element={<InspectionDashboard />} />
          <Route path="/auditor/profile" element={<AuditorProfileForm />} />
        </Route>
      </Route>
      <Route path="/admin/login" element={<AdminLoginForm />} />
      <Route element={<AdminRouteGuard />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
