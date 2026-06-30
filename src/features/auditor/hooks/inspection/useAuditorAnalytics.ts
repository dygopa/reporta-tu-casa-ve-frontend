import { useQuery } from '@tanstack/react-query'
import { fetchAuditorAnalytics } from '../../../properties/api/properties'
import { getAuditorToken } from '../../../../shared/utils/auth-storage'

export function useAuditorAnalytics() {
  const token = getAuditorToken()

  return useQuery({
    queryKey: ['auditor-analytics', token],
    queryFn: () => fetchAuditorAnalytics(token!),
    enabled: Boolean(token),
    refetchInterval: 20_000,
  })
}
