import { apiBase } from "../../../base/apiBase";

export async function deleteCandidateExperienceSer(id) {
    const token = localStorage.getItem("token")
    try {
        await apiBase.delete(`candidate/experiences/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return {status:1}
    } catch {
        return {status:0}
    }
}