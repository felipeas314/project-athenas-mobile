import { api } from './api'
import { Question } from '../types/question'

export async function getQuizQuestions(categoryId: number): Promise<Question[]> {
  const { data } = await api.get<Question[]>(`questions/quiz/${categoryId}`)

  return data.map((question) => ({
    ...question,
    options:
      typeof question.options === 'string'
        ? JSON.parse(question.options)
        : question.options,
  }))
}

export async function getQuizBySubcategory(subcategoryId: number): Promise<Question[]> {
  const { data } = await api.get<Question[]>(`questions/quiz/subcategory/${subcategoryId}`)

  return data.map((question) => ({
    ...question,
    options:
      typeof question.options === 'string'
        ? JSON.parse(question.options)
        : question.options,
  }))
}

export type QuizResultPayload = {
  categoryId: number
  categoryName: string
  totalQuestions: number
  correctCount: number
}

export type QuizResultResponse = {
  id: number
  categoryId: number
  categoryName: string
  totalQuestions: number
  correctCount: number
  percentage: number
  createdAt: string
}

export async function saveQuizResult(payload: QuizResultPayload): Promise<QuizResultResponse> {
  const { data } = await api.post<QuizResultResponse>('questions/quiz/result', payload)
  return data
}

export async function getQuizHistory(): Promise<QuizResultResponse[]> {
  const { data } = await api.get<QuizResultResponse[]>('questions/quiz/history')
  return data
}
