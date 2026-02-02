import jobService from '@/services/job/jobService'
import { useQuery } from '@tanstack/react-query'
import React from 'react'

export default function useCheckSaveJob(jobId) {
    return useQuery(
        {   
            queryKey: ["check-save-job", jobId],
            queryFn: () => jobService.checkSaveJob(jobId),
            enabled: !!jobId,
        }
    )
}
