import { api } from './api'

interface RegisterResponse {
  token: string
}

export async function registerUser(name: string, email: string, password: string): Promise<RegisterResponse> {
  const { data } = await api.post<RegisterResponse>('auth/', {
    name,
    email,
    password,
  })
  return data
}
