import { api } from './api'

export async function solveQuestionPhoto(uri: string): Promise<string> {
  const formData = new FormData()
  formData.append('image', {
    uri,
    name: 'question.jpg',
    type: 'image/jpeg',
  } as any)

  const response = await api.post('/question-solver/solve', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    responseType: 'text',
  })

  return response.data.toString()
}

export interface QuestionSolutionHistory {
  id: number
  imageUrl: string
  solution: string | null
  createdAt: string
}

export async function getQuestionSolverHistory(): Promise<QuestionSolutionHistory[]> {
  const { data } = await api.get<QuestionSolutionHistory[]>('/question-solver/history')
  return data
}
