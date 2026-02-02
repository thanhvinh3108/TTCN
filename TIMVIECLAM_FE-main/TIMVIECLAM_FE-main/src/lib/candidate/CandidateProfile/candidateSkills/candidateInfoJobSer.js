import { apiBase } from "../../../base/apiBase";

export async function candidateInfoJobSer(data) {
    const token = localStorage.getItem("token");
    try {
        await apiBase.put("/candidate/profile", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        return { status: 1 }

    } catch {
        return { status: 0 }
    }
}