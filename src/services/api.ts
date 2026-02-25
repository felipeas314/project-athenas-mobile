import axios from 'axios'
import { useAuthStore } from '../store/authStore'

export const api = axios.create({
  baseURL: 'http://172.20.10.6:3000',
})

// Interceptor para adicionar token JWT e logar requests
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    console.log('📤 Request:', config.method?.toUpperCase(), config.url)
    console.log('📤 Data:', config.data)
    console.log('📤 Auth:', token ? 'Token presente' : 'Sem token')
    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// Interceptor para logar responses e erros
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.config.url, response.status)
    console.log('✅ Data:', response.data)
    return response
  },
  (error) => {
    console.error('❌ API Error:', error.config?.url)
    console.error('❌ Status:', error.response?.status)
    console.error('❌ Message:', error.message)
    console.error('❌ Response Data:', error.response?.data)
    return Promise.reject(error)
  }
)
