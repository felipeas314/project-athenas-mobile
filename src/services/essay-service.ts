import { api } from './api'
// src/services/essay.ts

export async function sendEssayPhoto(uri: string): Promise<string> {
  const formData = new FormData()
  formData.append('image', {
    uri,
    name: 'essay.jpg',
    type: 'image/jpeg',
  } as any)

  // Força o responseType para 'text', garantindo que data seja string primitivo
  const response = await api.post('/essay/correct', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    responseType: 'text',
  })
  console.log(response.data.toString())
  // Garante o primitivo
  return response.data.toString()
}

