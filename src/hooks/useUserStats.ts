import { useQuery } from '@tanstack/react-query'
import { useFocusEffect } from '@react-navigation/native'
import { useCallback } from 'react'
import { getUserStats, UserStats } from '../services/question-service'

export function useUserStats() {
  const query = useQuery<UserStats>({
    queryKey: ['userStats'],
    queryFn: getUserStats,
    staleTime: 1000 * 60 * 1, // 1 minuto
    retry: 1,
  })

  // Refetch quando a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      query.refetch()
    }, [])
  )

  return query
}
