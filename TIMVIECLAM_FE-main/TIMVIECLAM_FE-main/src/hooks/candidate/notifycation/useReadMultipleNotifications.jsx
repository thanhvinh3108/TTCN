import { useMutation } from "@tanstack/react-query";
import notifycationService from "@/services/notifycationService";

export default function useReadMultipleNotifications() {
  return useMutation({
    mutationKey: ["read-multiple-notifications"],
    mutationFn: ({ ids }) => notifycationService.readMultipleNotifications(ids),
  });
}
