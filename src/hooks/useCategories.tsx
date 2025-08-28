import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../services/category-service'

export function useCategories() {
  console.log('HOOK CHAMADO')
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
  })
}
