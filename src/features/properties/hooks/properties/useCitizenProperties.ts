import { useQuery } from '@tanstack/react-query'
import { listCitizenProperties } from '../../api/properties'
import { getCitizenToken } from '../../../../shared/utils/auth-storage'

export function useCitizenProperties() {
  const token = getCitizenToken()

  return useQuery({
    queryKey: ['citizen-properties', token],
    queryFn: () => listCitizenProperties(token!),
    enabled: Boolean(token),
    refetchInterval: 30_000,
  })
}
