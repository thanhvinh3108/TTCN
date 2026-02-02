import { apiBase } from "../../../base/apiBase";

export async function deleteEducationSer(id) {
    const token = localStorage.getItem("token")
    try {
        await apiBase.delete(`candidate/educations/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}