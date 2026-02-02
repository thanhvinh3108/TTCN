import notifycationService from '@/services/notifycationService'
import { useMutation } from '@tanstack/react-query'
import React from 'react'

export default function useDeleteNotifyById() {
  return useMutation(
        {
    mutationKey: ["deleteNotifyById"],
    mutationFn: ({id}) => notifycationService.deleteNotifyById(id),
}
  )
}
