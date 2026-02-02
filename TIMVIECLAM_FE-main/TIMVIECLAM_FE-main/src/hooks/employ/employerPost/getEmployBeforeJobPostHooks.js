import { getBeginEmployerMyJobSer } from "@/lib/employ/employerPost/getBeginEmployerMyJobSer";
import employJobStore from "@/store/employer/employJobStore"

export async function getEmployBeforeJobPostHooks() {
    const res = await getBeginEmployerMyJobSer();
    const { createJobEmployer, setPaging } = employJobStore.getState();

    if (res.data) {
        createJobEmployer(res.data);
        setPaging(res.pageSize, res.page, res.totalPages, res.totalRecords)
    }
} 