import { Category } from '../types/category'
import { api } from './api'

export async function getCategories(): Promise<Category[]> {
  console.log('QUERY RUNNING')

  try {
    const response = await api.get<Category[]>('/category')
    console.log('RESPONSE', response.data)
    return response.data
  } catch (error) {
    console.error('ERRO AO BUSCAR CATEGORIAS', error)
    throw error
  }
}
