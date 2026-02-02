import { useQuery } from '@tanstack/react-query'
import jobService from '@/services/job/jobService'

export default function useGetJobById(jobId, queryParams) {
    return useQuery({
        queryKey: ["job", jobId, queryParams],
        queryFn: () => jobService.getJobById(jobId, queryParams),
        keepPreviousData: true,
        enabled: !!jobId,
        staleTime: 60_000,
    });
}
