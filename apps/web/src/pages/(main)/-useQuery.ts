import { useQuery } from '@tanstack/vue-query'
import { auth } from '@/api'

export function useUser() {
  return useQuery({
    queryKey: ['auth.me'],
    queryFn: auth,
  })
}
