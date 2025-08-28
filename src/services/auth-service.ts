import { api } from './api'

interface LoginResponse {
  access_token: string;
}

interface RegisterResponse {
  token: string
}

export async function loginUser(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("auth/login", {
    email,
    password,
  });
  return data;
}

export async function registerUser(name: string, email: string, password: string): Promise<RegisterResponse> {
  const { data } = await api.post<RegisterResponse>('auth/', {
    name,
    email,
    password,
  })
  return data
}
