import { apiBase } from "@/lib/base/apiBase";

export async function updateEmployValueJobSer(idJob, value) {
    const token = localStorage.getItem("token");
    try {
        await apiBase.put(`/jobs/${idJob}`, value, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return { status: 1 }
    } catch {
        console.log("da co loi xay ra");
        return { status: 0 }
    }
}