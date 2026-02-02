import { useQuery } from "@tanstack/react-query";
import jobService from "@/services/job/jobService";

export default function useCompanyByJob(jobId) {
  return useQuery({
    queryKey: ["companyByJob", jobId],
    queryFn: () => jobService.getCompanyByJobId(jobId),
    enabled: !!jobId, 
  });
}
