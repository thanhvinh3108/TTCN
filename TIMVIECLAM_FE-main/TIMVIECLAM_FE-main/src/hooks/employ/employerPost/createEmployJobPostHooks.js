import { createEmployJobPostSer } from "@/lib/employ/employerPost/createEmployJobPostSer";
import { notify } from "@/utils/Notify";
import { getBeginEmployerMyJobSer } from "@/lib/employ/employerPost/getBeginEmployerMyJobSer";
import employJobStore from "@/store/employer/employJobStore"


export async function createEmployJobPostHooks(data) {
    const res = await createEmployJobPostSer(data);

    if (res.status === 1) {
        notify.success("Đăng tuyển thành công");
        const res = await getBeginEmployerMyJobSer();
        if (res.data) {
            const { createJobEmployer } = employJobStore.getState();
            createJobEmployer(res.data);
        }
        return {
            status: 1
        }
    }

    notify.error("đã có lỗi xảy ra")
    return {
        status: 0
    }

}