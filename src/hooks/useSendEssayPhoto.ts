import { useMutation } from '@tanstack/react-query'
import { sendEssayPhoto } from '../services/essay-service'

export function useSendEssayPhoto(onSuccess: (content: string) => void) {
  return useMutation<string, unknown, string>({
    mutationFn: sendEssayPhoto,
    onSuccess,
  })
}
