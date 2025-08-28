// src/store/authStore.ts
import { create } from 'zustand'
import { jwtDecode } from 'jwt-decode'

type User = {
  id: number | string
  email: string
}

type AuthState = {
  token: string | null
  user: User | null
  setAuthToken: (token: string) => void
  clearAuth: () => void
}

type JwtPayload = {
  sub?: string | number
  id?: string | number
  email: string
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,

  setAuthToken: (token: string) => {
    try {
      const decoded = jwtDecode<JwtPayload>(token)
      console.log('decoded')
      console.log(decoded)
      const user = {
        id: decoded.id ?? decoded.sub ?? '',
        email: decoded.email,
      }

      set({ token, user })
    } catch (err) {
      set({ token, user: null })
    }
  },

  clearAuth: () => set({ token: null, user: null }),
}))
