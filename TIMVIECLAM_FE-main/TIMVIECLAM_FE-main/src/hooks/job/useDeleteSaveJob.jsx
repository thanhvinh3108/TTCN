import jobService from '@/services/job/jobService'
import { notify } from '@/utils/Notify'
import { useMutation } from '@tanstack/react-query'

export default function useDeleteSaveJob() {
    return useMutation(
        {
            mutationKey:["delete-save-job"],
            mutationFn:(id)  => jobService.deleteSaveJob(id),

            onSuccess: () => notify.success("Xóa công việc thành công"),
            onError: () => notify.error("Xóa công việc thất bại")
        })
}
