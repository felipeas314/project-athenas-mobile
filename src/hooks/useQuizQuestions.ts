import { useQuery } from '@tanstack/react-query'
import { getQuizQuestions, getQuizBySubcategory } from '../services/quiz-service'

export function useQuizQuestions(categoryId: number) {
  return useQuery({
    queryKey: ['quiz', categoryId],
    queryFn: () => getQuizQuestions(categoryId),
    enabled: !!categoryId,
  })
}

export function useQuizBySubcategory(subcategoryId: number) {
  return useQuery({
    queryKey: ['quiz-subcategory', subcategoryId],
    queryFn: () => getQuizBySubcategory(subcategoryId),
    enabled: !!subcategoryId,
  })
}
