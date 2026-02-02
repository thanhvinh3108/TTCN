import jobService from "@/services/job/jobService";
import { useMutation } from "@tanstack/react-query";

export default function useResetPassword() {
  return useMutation({
    mutationKey: ["reset-password"],
    mutationFn: ({ email, otp, newPassword }) =>
      jobService.resetPassword({
        email,
        otp,
        newPassword,
      }),
  });
}
