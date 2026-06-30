import { AppRouter } from '../router'
import { SessionExpiryHandler } from '../../shared/components/session-expiry-handler'
import { RouteSeoHandler } from '../../shared/components/seo/route-seo-handler'

export default function App() {
  return (
    <>
      <SessionExpiryHandler />
      <RouteSeoHandler />
      <AppRouter />
    </>
  )
}
