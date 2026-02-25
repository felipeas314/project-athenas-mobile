import { api } from './api'

export interface User {
  id: number
  name: string
  email: string
  birthday?: string
  state?: string
  grade?: string
  createdAt: string
}

interface RegisterUserData {
  name: string
  email: string
  password: string
  birthday?: string
  state?: string
  grade?: string
}

export interface UpdateUserData {
  name?: string
  birthday?: string
  state?: string
  grade?: string
  currentPassword?: string
  newPassword?: string
}

export async function registerUser(data: RegisterUserData): Promise<User> {
  const { data: user } = await api.post<User>('users', data)
  return user
}

export async function getCurrentUser(): Promise<User> {
  const { data: user } = await api.get<User>('users/me')
  return user
}

export async function updateUser(data: UpdateUserData): Promise<User> {
  const { data: user } = await api.put<User>('users/me', data)
  return user
}
