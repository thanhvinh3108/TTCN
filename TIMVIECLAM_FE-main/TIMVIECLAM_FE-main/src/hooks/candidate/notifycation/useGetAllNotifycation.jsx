import notifycationService from '@/services/notifycationService'
import { useQuery } from '@tanstack/react-query'

export default function useGetAllNotifycation(params) {
  return useQuery({
    queryKey: ['Notifycations', params],
    queryFn: () => notifycationService.getNotifications(params),
    keepPreviousData: true,
    enabled: !!params,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  })
}
