import notifycationService from '@/services/notifycationService'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useGetNotifyCationById(id) {
    return useQuery({
        queryKey: ["getNotifyCationById"],
        queryFn: () => notifycationService.getNotificationById(id)
    }
    )
}
