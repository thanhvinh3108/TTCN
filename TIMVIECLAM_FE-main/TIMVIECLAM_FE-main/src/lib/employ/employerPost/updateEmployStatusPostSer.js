import { apiBase } from "@/lib/base/apiBase";

export async function updateEmployStatusPostSer(id, valueStatus) {
    const token = localStorage.getItem("token");
    try {
        await apiBase.patch(`/jobs/${id}/status`, { status: valueStatus }, {
            headers: {
                Authorization: `Bearer ${token}`
            }

        })

        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}