import { api } from './api'

export interface StudyTask {
  id: number
  studyPlanId: number
  dayOfWeek: number
  subject: string
  topic: string
  duration: number
  order: number
  isCompleted: boolean
  completedAt: string | null
}

export interface StudyPlan {
  id: number
  userId: number
  goal: string
  targetDate: string | null
  hoursPerDay: number
  daysPerWeek: number
  subjects: string[]
  weakSubjects: string[]
  schedule: DaySchedule[]
  isActive: boolean
  createdAt: string
  updatedAt: string
  tasks: StudyTask[]
}

export interface DaySchedule {
  dayOfWeek: number
  dayName: string
  tasks: {
    subject: string
    topic: string
    duration: number
  }[]
}

export interface CreateStudyPlanData {
  goal: string
  targetDate?: string
  hoursPerDay: number
  daysPerWeek: number
  subjects: string[]
  weakSubjects?: string[]
}

export interface StudyProgress {
  totalTasks: number
  completedTasks: number
  totalMinutes: number
  completedMinutes: number
  percentage: number
}

export async function createStudyPlan(data: CreateStudyPlanData): Promise<StudyPlan> {
  const { data: plan } = await api.post<StudyPlan>('study-plan', data)
  return plan
}

export async function getActiveStudyPlan(): Promise<StudyPlan | null> {
  const { data: plan } = await api.get<StudyPlan | null>('study-plan')
  return plan
}

export async function getStudyProgress(): Promise<StudyProgress | null> {
  const { data: progress } = await api.get<StudyProgress | null>('study-plan/progress')
  return progress
}

export async function toggleTaskCompletion(taskId: number): Promise<StudyTask> {
  const { data: task } = await api.put<StudyTask>(`study-plan/task/${taskId}/toggle`)
  return task
}

export async function resetWeeklyTasks(): Promise<StudyPlan> {
  const { data: plan } = await api.put<StudyPlan>('study-plan/reset')
  return plan
}

export async function deleteStudyPlan(): Promise<void> {
  await api.delete('study-plan')
}
