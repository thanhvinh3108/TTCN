import { apiBase } from "../../../base/apiBase";

export async function updateCandidateExperienceSer(id, data) {
    const token = localStorage.getItem("token")
    try {
        await apiBase.put(`candidate/experiences/${id}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}