import { apiBase } from "@/lib/base/apiBase";
import {defaultQueryJobEmployParams} from "@/store/employer/employJobStore";

export async function getBeginEmployerMyJobSer() {
    const token = localStorage.getItem("token");

    try {
        const res = await apiBase.get("/jobs/employer/my-jobs", {
            params: defaultQueryJobEmployParams,
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return res.data;

    } catch {
        return null;
    }
}