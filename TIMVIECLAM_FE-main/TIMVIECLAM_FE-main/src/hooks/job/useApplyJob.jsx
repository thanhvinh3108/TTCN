import { useMutation } from "@tanstack/react-query";
import { jobService } from "@/services/job/jobService";
import { notify } from "@/utils/Notify";

export default function useApplyJob() {
  return useMutation({
    mutationFn: jobService.applyJob,

    onSuccess: () => {
      notify.success("Nộp hồ sơ thành công!");
    },

    onError: (error) => {
      const response = error?.response;
      const data = response?.data;

      const errorCode = data?.errorCode;
      const message = data?.message;

      // ===== Business errors =====
      switch (errorCode) {
        case "JOB_NOT_ACTIVE":
          notify.error(message || "Tin tuyển dụng không còn nhận ứng tuyển.");
          break;

        case "ALREADY_APPLIED":
          notify.warning(message || "Bạn đã ứng tuyển tin này trước đó.");
          break;

        case "CV_REQUIRED":
          notify.error(message || "Vui lòng tải lên CV.");
          break;

        // ===== Auth / Permission =====
        case "UNAUTHORIZED":
          notify.error("Bạn cần đăng nhập để ứng tuyển.");
          break;

        // ===== Default =====
        default:
          if (response?.status >= 500) {
            notify.error("Hệ thống đang bận, vui lòng thử lại sau.");
          } else {
            notify.error(message || "Có lỗi xảy ra, vui lòng thử lại.");
          }
      }
    },
  });
}
