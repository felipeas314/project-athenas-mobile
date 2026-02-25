import { useQuery } from '@tanstack/react-query'
import { getPendingQuestionsBySubcategory } from '../services/question-service'
import { useAuthStore } from '../store/authStore'

export function useQuestions(subcategoryId: number) {
  const token = useAuthStore((s) => s.token)

  return useQuery({
    queryKey: ['questions', subcategoryId, token],
    queryFn: () => getPendingQuestionsBySubcategory(subcategoryId),
    enabled: !!subcategoryId && !!token,
  })
}
