import { useQuery } from "@tanstack/react-query";
import savedJobService from "@/services/job/jobService";

export default function useSavedJobs(params) {
  return useQuery({
    queryKey: ["savedJobs", params],
    queryFn: () => savedJobService.getSavedJobs(params),
  });
}
