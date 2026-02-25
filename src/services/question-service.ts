import { api } from './api'
import { Question } from '../types/question'

export async function getQuestionsBySubcategory(subcategoryId: number): Promise<Question[]> {
  const { data } = await api.get<Question[]>(`questions/subcategory/${subcategoryId}`)

  // Parse options se vier como string JSON
  return data.map((question) => ({
    ...question,
    options: typeof question.options === 'string'
      ? JSON.parse(question.options)
      : question.options,
  }))
}

interface PendingQuestionsResponse {
  questions: Question[]
  allCompleted: boolean
}

export async function getPendingQuestionsBySubcategory(
  subcategoryId: number
): Promise<PendingQuestionsResponse> {
  const { data } = await api.get<PendingQuestionsResponse>(
    `questions/subcategory/${subcategoryId}/pending`
  )

  // Parse options se vier como string JSON
  return {
    ...data,
    questions: data.questions.map((question) => ({
      ...question,
      options: typeof question.options === 'string'
        ? JSON.parse(question.options)
        : question.options,
    })),
  }
}

export async function getQuestionById(id: number): Promise<Question> {
  const { data } = await api.get<Question>(`questions/${id}`)

  // Parse options se vier como string JSON
  return {
    ...data,
    options: typeof data.options === 'string'
      ? JSON.parse(data.options)
      : data.options,
  }
}

export async function getAllQuestions(): Promise<Question[]> {
  const { data } = await api.get<Question[]>('questions')

  // Parse options se vier como string JSON
  return data.map((question) => ({
    ...question,
    options: typeof question.options === 'string'
      ? JSON.parse(question.options)
      : question.options,
  }))
}

interface AnswerResponse {
  isCorrect: boolean
  correctAnswer: string
  message: string
}

export async function answerQuestion(
  questionId: number,
  userAnswer: string
): Promise<AnswerResponse> {
  const { data } = await api.post<AnswerResponse>(`questions/${questionId}/answer`, {
    userResponse: userAnswer,
  })
  return data
}

export interface UserStats {
  totalAnswered: number
  correctAnswers: number
  answeredToday: number
  accuracyRate: number
  streak: number
  lastQuiz: {
    categoryName: string
    percentage: number
    correctCount: number
    totalQuestions: number
    createdAt: string
  } | null
}

export async function getUserStats(): Promise<UserStats> {
  const { data } = await api.get<UserStats>('questions/user/stats')
  return data
}
