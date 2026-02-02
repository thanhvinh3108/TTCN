import jobService from '@/services/job/jobService'
import { useQuery } from '@tanstack/react-query'

export default function useJobsRelated({ jobId, count = 5}) {
    return useQuery(
        {
            queryKey: ["jobs-related", jobId, count],
            queryFn: () => jobService.getJobsRelative(jobId, count),
            keepPreviousData: true,
            staleTime: 60_000,
        }

    )
}
