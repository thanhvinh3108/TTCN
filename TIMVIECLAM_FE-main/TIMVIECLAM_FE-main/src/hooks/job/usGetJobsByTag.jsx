import { useQuery } from "@tanstack/react-query";
import jobService from "@/services/job/jobService";

export default function useJobsByTag({tagName, params}) {
  return useQuery({
    queryKey: ["jobsByTag", tagName, params],
    queryFn: () => jobService.getJobsByTag(tagName, params),
    enabled: !!tagName, // chỉ chạy khi có tag
  });
}
