import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import {
  deleteCitizenProperty,
  getCitizenPropertyById,
  updateCitizenProperty,
} from '../../api/properties'
import { getCitizenToken } from '../../../../shared/utils/auth-storage'
import type { DamageLevel } from '../../../../shared/types/platform'

export interface UpdateCitizenPropertyPayload {
  ownerName: string
  writtenAddress: string
  buildingDetails: string
  latitude: number
  longitude: number
  damageLevel: DamageLevel
}

export function useCitizenPropertyDetail(propertyId: string | undefined) {
  const token = getCitizenToken()

  return useQuery({
    queryKey: ['citizen-property', propertyId, token],
    queryFn: () => getCitizenPropertyById(token!, propertyId!),
    enabled: Boolean(token && propertyId),
  })
}

export function useUpdateCitizenProperty(propertyId: string) {
  const token = getCitizenToken()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (payload: UpdateCitizenPropertyPayload) =>
      updateCitizenProperty(token!, propertyId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['citizen-properties'] })
      queryClient.invalidateQueries({ queryKey: ['citizen-property', propertyId] })
      navigate(`/citizen/properties/${propertyId}`)
    },
  })
}

export function useDeleteCitizenProperty(propertyId: string) {
  const token = getCitizenToken()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: () => deleteCitizenProperty(token!, propertyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['citizen-properties'] })
      navigate('/citizen/dashboard')
    },
  })
}
