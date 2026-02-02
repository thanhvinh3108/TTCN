import { useQuery } from "@tanstack/react-query";
import applicationService from "@/services/job/jobService";

export default function useCheckApplication(jobId) {
  return useQuery({
    queryKey: ["checkApplication", jobId],
    queryFn: () => applicationService.checkApplication(jobId),
    enabled: !!jobId, 
  });
}
