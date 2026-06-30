import { Navigate, useParams } from 'react-router-dom'

export function PropertyDetailRedirect() {
  const { id } = useParams<{ id: string }>()
  return <Navigate to={`/citizen/properties/${id}`} replace />
}
