import notifycationService from '@/services/notifycationService'
import { useMutation } from '@tanstack/react-query'
import React from 'react'

export default function useDeleteNotifyByRead() {
    return useMutation(
        {
            mutationKey: ["deleteNotifyByRead"],
            mutationFn: () => notifycationService.deleteNotifyByRead(),
        }
    )
}
