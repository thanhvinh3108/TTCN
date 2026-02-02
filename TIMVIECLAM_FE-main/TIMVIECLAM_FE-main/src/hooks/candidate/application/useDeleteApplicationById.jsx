import { useMutation, useQueryClient } from "@tanstack/react-query";
import applicationService from "@/services/job/jobService";

export function useDeleteApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => applicationService.deleteApplication(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["applications"]);
    },
  });
}
