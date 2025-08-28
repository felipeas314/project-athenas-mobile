import { useQuery } from '@tanstack/react-query'
import { fetchSubcategories } from '../services/sub-category-service'

export function useSubcategories(categoryId: number) {
  return useQuery({
    queryKey: ['subcategories', categoryId],
    queryFn: () => fetchSubcategories(categoryId),
  })
}
