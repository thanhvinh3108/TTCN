import jobService from "@/services/job/jobService";
import { useQuery } from "@tanstack/react-query";

export default function useMyApplications(queryParams){
  return useQuery({
    queryKey: ["myApplications", queryParams],
    queryFn: () => jobService.getMyApplications(queryParams),
    keepPreviousData: true,
  });
};
