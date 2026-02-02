import notifycationService from "@/services/notifycationService";
import { useMutation } from "@tanstack/react-query";

export default function useReadNotifyId() {
  return useMutation({
    mutationKey: ["readNotification"],
    mutationFn: ({ id }) => notifycationService.updateNotifyRead(id),
  });
}
