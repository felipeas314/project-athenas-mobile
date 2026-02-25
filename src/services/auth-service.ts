import { api } from './api'

interface LoginResponse {
  access_token: string
}

export async function loginUser(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('auth/login', {
    email,
    password,
  })
  return data
}
