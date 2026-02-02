import notifycationService from "@/services/notifycationService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useReadAllNotify() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["readNotification"],
    mutationFn: () => notifycationService.updateNotifyReadAll,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["Notifycations"],
      });
    },
  });
}
