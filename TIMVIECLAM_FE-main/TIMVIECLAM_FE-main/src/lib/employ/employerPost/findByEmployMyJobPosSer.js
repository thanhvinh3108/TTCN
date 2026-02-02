import { apiBase } from "@/lib/base/apiBase";
import { buildJobQueryParams } from "@/store/employer/employJobStore";

export async function findByEmployMyJobPosSer(pageNumber, pageSize, findKey, status) {
    const token = localStorage.getItem("token");
    const params = buildJobQueryParams(pageNumber, pageSize, findKey, status);
    try {
        const res = await apiBase.get("/jobs/employer/my-jobs", {
            params: params,
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data;

    } catch {
        return null;
    }
}