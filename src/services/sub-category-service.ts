import { SubCategory } from '../types/sub-category'
import { api } from './api'

export async function fetchSubcategories(categoryId: number): Promise<SubCategory[]> {
  try {
    const response = await api.get(`/sub-category/find-by-category/${categoryId}`)
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}
