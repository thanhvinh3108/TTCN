import { deleteEmployJobPostSer } from "@/lib/employ/employerPost/deleteEmployJobPostSer";
import employJobStore from "@/store/employer/employJobStore";
import { notify } from "@/utils/Notify";

export async function deleteEmployJobPostHooks(id) {
    const res = await deleteEmployJobPostSer(id);
    if (res.status == 1) {
        const { deleteJobEmployer } = employJobStore.getState();
        deleteJobEmployer(id);
        notify.success("Xóa thành công");
    }
    else {
        notify.error("Xóa thất bại")
    }
}