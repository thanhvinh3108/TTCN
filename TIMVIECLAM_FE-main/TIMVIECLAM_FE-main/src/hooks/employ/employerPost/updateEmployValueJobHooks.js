import { updateEmployValueJobSer } from "@/lib/employ/employerPost/updateEmployValueJobSer";
import { notify } from "@/utils/Notify";
import employJobStore from "@/store/employer/employJobStore";

export async function updateEmployValueJobSerHooks(idJob, value) {
    const res = await updateEmployValueJobSer(idJob, value);
    if (res.status === 1) {
        const { updateValuesJob } = employJobStore.getState();
        updateValuesJob(idJob, value)
        notify.success("Cập nhật giá trị thành công")
    }
    else {
        notify.error("Cập nhật giá trị thât bại");
    }
}