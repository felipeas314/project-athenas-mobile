import { useQuery } from '@tanstack/react-query'
import { getReviewQuestions } from '../services/review-service'

export function useReviewQuestions(categoryId: number) {
  return useQuery({
    queryKey: ['reviewQuestions', categoryId],
    queryFn: () => getReviewQuestions(categoryId),
    enabled: !!categoryId,
  })
}
