import { useQuery } from '@tanstack/react-query'
import { listAuditQueue } from '../../../properties/api/properties'
import { getAuditorToken } from '../../../../shared/utils/auth-storage'

export function useAuditQueue() {
  const token = getAuditorToken()

  return useQuery({
    queryKey: ['audit-queue', token],
    queryFn: () => listAuditQueue(token!),
    enabled: Boolean(token),
    refetchInterval: 20_000,
  })
}
