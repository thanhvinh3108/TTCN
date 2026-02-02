import jobService from '@/services/job/jobService'
import { notify } from '@/utils/Notify'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function useAddSaveJob() {
    const queryClient = useQueryClient();
    return useMutation(
        {
            mutationKey: ["add-save-job"],
            mutationFn: jobService.saveJob,

            onSuccess: (_,jobId) => {
                notify.success("Lưu thành công!")
                queryClient.invalidateQueries({
                    queryKey: ["check-save-job",jobId],

                })
            },
            onError: () => notify.error("Có lỗi xảy ra, vui lòng thử lại.")
        })
}
