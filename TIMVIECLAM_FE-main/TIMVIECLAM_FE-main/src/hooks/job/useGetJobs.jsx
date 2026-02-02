import { useQuery } from '@tanstack/react-query'
import jobService from '@/services/job/jobService'

export default function useGetJobs(queryParams) {
    return useQuery({
        queryKey: ["jobs",queryParams],
        queryFn:() =>  jobService.getJobs(queryParams),
        keepPreviousData: true,
        staleTime: 60_000,
    });
}
