import { updateEmployStatusPostSer } from "@/lib/employ/employerPost/updateEmployStatusPostSer";
import { notify } from "@/utils/Notify";
import employJobStore from "@/store/employer/employJobStore";

export async function updateEmployStatusPostHooks(idJob, statusJob) {
    const res = await updateEmployStatusPostSer(idJob, statusJob);
    if (res.status === 1) {
        const { updateStatus } = employJobStore.getState();
        updateStatus(idJob, statusJob);
        notify.success("Cập nhật trạng thái thành công")
    }
    else {
        notify.error("Cập nhật trạng thái thất bại")
    }
}