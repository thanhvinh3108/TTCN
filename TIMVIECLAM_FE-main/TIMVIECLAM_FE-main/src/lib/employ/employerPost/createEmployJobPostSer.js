import { apiBase } from "@/lib/base/apiBase";

export async function createEmployJobPostSer(data) {
    const token = localStorage.getItem("token");
    try {
        const res = await apiBase.post("/jobs", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return {
            status: 1,
            message: res.data
        }
    } catch (err) {
        return {
            status: 0,
            message: err.response?.data
        }
    }
}