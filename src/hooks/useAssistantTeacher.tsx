import { useMutation } from '@tanstack/react-query'
import { sendAssistantQuestion } from '../services/teacher-assistant-service'

/**
 * Hook para enviar uma dúvida ao Professor Assistente e receber a explicação.
 */
export function useAssistantQuestion(onSuccess?: (response: string) => void, onError?: () => void) {
  return useMutation({
    mutationFn: (question: string) => sendAssistantQuestion(question),
    onSuccess,
    onError,
  })
}
