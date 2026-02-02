import { apiBase } from "../../../base/apiBase";

export async function updateEducationSer(id, data) {
    const token = localStorage.getItem("token")
    try {
        await apiBase.put(`candidate/educations/${id}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}