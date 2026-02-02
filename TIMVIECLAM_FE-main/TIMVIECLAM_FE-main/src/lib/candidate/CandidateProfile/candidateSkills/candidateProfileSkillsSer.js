import { apiBase } from "../../../base/apiBase";

export async function candidateProfileSkillsSer() {
    const token = localStorage.getItem("token");
    try {
        const res = await apiBase.get("/candidate/profile", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
        );
        return {
            status:1,
            message:res.data.data
        }
    } catch {
        return {
            status:0
        }
    }
}