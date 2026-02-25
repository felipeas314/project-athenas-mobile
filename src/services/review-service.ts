import { api } from './api'
import { Question } from '../types/question'

export async function getReviewQuestions(categoryId: number): Promise<Question[]> {
  const { data } = await api.get<Question[]>(`questions/review/${categoryId}`)

  return data.map((question) => ({
    ...question,
    options:
      typeof question.options === 'string'
        ? JSON.parse(question.options)
        : question.options,
  }))
}

export type ReviewStats = {
  wrongCount: number
  correctCount: number
  totalAnswered: number
  hasQuestionsToReview: boolean
}

export async function getReviewStats(categoryId: number): Promise<ReviewStats> {
  const { data } = await api.get<ReviewStats>(`questions/review/${categoryId}/stats`)
  return data
}

export type UpdateReviewAnswerResponse = {
  isCorrect: boolean
  correctAnswer: string
}

export async function updateReviewAnswer(
  questionId: number,
  userResponse: string
): Promise<UpdateReviewAnswerResponse> {
  const { data } = await api.post<UpdateReviewAnswerResponse>(
    `questions/review/${questionId}/answer`,
    { userResponse }
  )
  return data
}
