import { apiBase } from "@/lib/base/apiBase";

export async function deleteEmployJobPostSer(id) {
    const token = localStorage.getItem("token");
    try {
        await apiBase.delete(`/jobs/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return {
            status: 1
        }
    } catch (error) {
        return {
            status: 0,
            message: error.response?.data
        }
    }
}