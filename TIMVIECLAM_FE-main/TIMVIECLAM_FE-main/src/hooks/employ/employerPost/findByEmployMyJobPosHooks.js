import { findByEmployMyJobPosSer } from "@/lib/employ/employerPost/findByEmployMyJobPosSer";
import employJobStore from "@/store/employer/employJobStore"

export async function findByEmployMyJobPosHooks(pageNumber, pageSize, findKey, status) {
    const res = await findByEmployMyJobPosSer(pageNumber, pageSize, findKey, status);
    const { createJobEmployer, setPaging } = employJobStore.getState();

    if (res.data) {
        createJobEmployer(res.data);
        setPaging(res.pageSize, res.page, res.totalPages, res.totalRecords)
    }
} 