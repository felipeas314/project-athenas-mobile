// src/services/assistant.ts
import { api } from './api'

/**
 * Envia a dúvida do aluno para o endpoint do Professor Assistente.
 * @param question Texto completo da dúvida.
 */
export async function sendAssistantQuestion(question: string): Promise<string> {
  console.log('sendAssistantQuestion')
  const response = await api.post('/teacher-assistant/ask', { userId:1, studentMessage:question })
  return response.data.explanation // ajuste conforme o nome real da chave
}
