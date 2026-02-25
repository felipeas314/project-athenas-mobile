import { useMutation } from '@tanstack/react-query'
import { solveQuestionPhoto } from '../services/question-solver-service'

export function useSolveQuestion(onSuccess: (solution: string) => void) {
  return useMutation<string, unknown, string>({
    mutationFn: solveQuestionPhoto,
    onSuccess,
  })
}
