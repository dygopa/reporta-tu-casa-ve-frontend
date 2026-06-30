import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { evaluateProperty, getPropertyById } from '../../../properties/api/properties'
import { getAuditorToken } from '../../../../shared/utils/auth-storage'
import type { EvaluationDecision } from '../../../../shared/types/platform'

export function usePropertyEvaluation(propertyId: string | null) {
  const token = getAuditorToken()
  const queryClient = useQueryClient()

  const detailQuery = useQuery({
    queryKey: ['property-detail', propertyId, token],
    queryFn: () => getPropertyById(token!, propertyId!),
    enabled: Boolean(token && propertyId),
  })

  const evaluateMutation = useMutation({
    mutationFn: (payload: {
      decision: EvaluationDecision
      inspectionNotes: string
    }) => evaluateProperty(token!, propertyId!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['audit-queue'] })
      queryClient.invalidateQueries({ queryKey: ['auditor-analytics'] })
      queryClient.invalidateQueries({ queryKey: ['property-detail', propertyId] })
    },
  })

  return {
    property: detailQuery.data,
    isLoading: detailQuery.isLoading,
    evaluate: evaluateMutation.mutate,
    isEvaluating: evaluateMutation.isPending,
    evaluateError: evaluateMutation.error?.message ?? null,
  }
}
