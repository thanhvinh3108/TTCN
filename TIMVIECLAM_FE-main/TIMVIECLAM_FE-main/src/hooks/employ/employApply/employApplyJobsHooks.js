import {
    employerApplicationsAllJobsSer, getEmployerApplicationsStatisticsSer,
    getEmployerApplicationsDetailedProfileSer, updateEmployerApplyStatusAndNoteSer,
    findEmployerJobApplySer
} from "@/lib/employ/employerJobApply/EmployerJobApplySer";
import employerApplyStore from "@/store/employer/employerApplyStore"
import { notify } from "@/utils/Notify";

export async function employerApplicationsAllJobsHooks() {
    const res = await employerApplicationsAllJobsSer();
    const { setLoading } = employerApplyStore.getState();
    setLoading(true)
    if (res) {
        const { createAppJob, setPaging, setStatistics } = employerApplyStore.getState();
        createAppJob(res.data);
        setPaging(res.pageSize, res.page, res.totalPages, res.totalRecords)
    }
    await getEmployerApplicationsStatisticsHooks();
    setLoading(false)

}

export async function findEmployerJobApplyHooks(pageNumber, pageSize, findKey, status, oder) {
    const { setLoading } = employerApplyStore.getState();
    setLoading(true)
    const res = await findEmployerJobApplySer(pageNumber, pageSize, findKey, status, oder);
    if (res) {
        const { createAppJob, setPaging } = employerApplyStore.getState();
        createAppJob(res.data);
        setPaging(res.pageSize, res.page, res.totalPages, res.totalRecords)
    }
    setLoading(false)
}

export async function getEmployerApplicationsStatisticsHooks() {
    const res = await getEmployerApplicationsStatisticsSer();
    const { setLoading } = employerApplyStore.getState();
    setLoading(true)
    if (res) {
        const { setStatistics } = employerApplyStore.getState();
        setStatistics(res.Accepted, res.Interviewed, res.Rejected, res.Reviewing, res.Shortlisted, res.Submitted)
    }
    setLoading(false)
}

export async function getEmployerApplicationsDetailedProfileHooks(id) {
    const res = await getEmployerApplicationsDetailedProfileSer(id);
    const { setLoading } = employerApplyStore.getState();
    setLoading(true)
    if (res) {
        const { createDetailedProfile } = employerApplyStore.getState();
        createDetailedProfile(res)
    }
    else
        notify.error("đã có lỗi xảy ra");

    setLoading(false)
}

export async function updateEmployerApplyStatusAndNoteHooks(id, data) {
    const res = await updateEmployerApplyStatusAndNoteSer(id, data);
    const { setLoading } = employerApplyStore.getState();
    setLoading(true)
    if (res.status === 1) {
        const { updateStatusAndNotes } = employerApplyStore.getState();
        updateStatusAndNotes(data)
        await getEmployerApplicationsStatisticsHooks();
    }
    else
        notify.error("đã có lỗi xảy ra");

    setLoading(false)
}