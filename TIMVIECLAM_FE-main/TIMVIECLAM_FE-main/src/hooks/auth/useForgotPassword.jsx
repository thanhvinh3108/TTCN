import jobService from "@/services/job/jobService";
import { useMutation } from "@tanstack/react-query";

export default function useForgotPassword() {
  return useMutation({
    mutationKey: ["forgot-password"],
    mutationFn: (email) => jobService.forgotPassword(email),
  });
}
