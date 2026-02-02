import { apiBase } from "@/lib/base/apiBase";
import { defaultQueryApplyEmployParams, buildJobApplyQueryParams } from "@/store/employer/employerApplyStore";

const token = localStorage.getItem("token");

export async function employerApplicationsAllJobsSer() {
    try {
        const res = await apiBase.get("/applications/employer/all", {
            params: defaultQueryApplyEmployParams,
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return res.data;
    }
    catch {
        return null;
    }
}

export async function getEmployerApplicationsStatisticsSer() {
    try {
        const res = await apiBase.get("/applications/employer/statistics", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return res.data.data;
    }
    catch {
        return null;
    }
}

export async function getEmployerApplicationsDetailedProfileSer(id) {
    try {
        const res = await apiBase.get(`/applications/employer/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        console.log(res.data.data)

        return res.data.data;
    }
    catch {
        return null;
    }
}
export async function createScheduleInterView(formData, id) {
    try {
        const res = await apiBase.post(
            `/applications/employer/${id}/schedule-interview`,
            formData
            , {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

        console.log(res.data.data)

        return 1;
    }
    catch {
        return -1;
    }
}
export async function updateScheduleInterView(formData, id) {
    try {
        const res = await apiBase.put(
            `/applications/employer/${id}/interview`,
            formData
            , {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

        console.log(res.data.data)

        return 1;
    }
    catch {
        return -1;
    }
}

export async function updateEmployerApplyStatusAndNoteSer(id, data) {
    try {
        await apiBase.patch(`/applications/employer/${id}/status`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return { status: 1 }
    }
    catch {
        return { status: 0 }
    }
}

export async function findEmployerJobApplySer(pageNumber, pageSize, findKey, status, oder) {
    const param = buildJobApplyQueryParams(pageNumber, pageSize, findKey, status, oder);
    try {

        const res = await apiBase.get(`/applications/employer/all`, {
            params: param,
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return res.data;
    }
    catch {
        return null;
    }
}