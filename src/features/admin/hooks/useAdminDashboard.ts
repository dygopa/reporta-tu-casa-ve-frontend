import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createAdminAuditor,
  fetchAdminAuditors,
  fetchAdminDashboardStats,
  fetchAdminMapData,
  toggleAdminAuditor,
} from '../api/admin'
import { getAdminToken } from '../../../shared/utils/auth-storage'
import type { CreateAuditorPayload } from '../../../shared/types/platform'

export function useAdminDashboardStats() {
  const token = getAdminToken()

  return useQuery({
    queryKey: ['admin-dashboard-stats', token],
    queryFn: () => fetchAdminDashboardStats(token!),
    enabled: Boolean(token),
  })
}

export function useAdminMapData() {
  const token = getAdminToken()

  return useQuery({
    queryKey: ['admin-map-data', token],
    queryFn: () => fetchAdminMapData(token!),
    enabled: Boolean(token),
  })
}

export function useAdminAuditors() {
  const token = getAdminToken()
  const queryClient = useQueryClient()

  const listQuery = useQuery({
    queryKey: ['admin-auditors', token],
    queryFn: () => fetchAdminAuditors(token!),
    enabled: Boolean(token),
  })

  const createMutation = useMutation({
    mutationFn: (payload: CreateAuditorPayload) => createAdminAuditor(token!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-auditors'] })
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-stats'] })
    },
  })

  const toggleMutation = useMutation({
    mutationFn: (auditorId: string) => toggleAdminAuditor(token!, auditorId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-auditors'] })
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-stats'] })
    },
  })

  return {
    auditors: listQuery.data ?? [],
    isLoading: listQuery.isLoading,
    isError: listQuery.isError,
    refetch: listQuery.refetch,
    createAuditor: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    createError: createMutation.error?.message ?? null,
    toggleAuditor: toggleMutation.mutate,
    isToggling: toggleMutation.isPending,
  }
}
