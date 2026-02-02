import notifycationService from '@/services/notifycationService'
import { useMutation } from '@tanstack/react-query'
import React from 'react'

export default function useDeleteNotifyAll() {
    return useMutation({
        mutationKey: ["deleteNotifyAll"],
        mutationFn: () => notifycationService.deleteNotifyByAll(),
    }
    )
}
