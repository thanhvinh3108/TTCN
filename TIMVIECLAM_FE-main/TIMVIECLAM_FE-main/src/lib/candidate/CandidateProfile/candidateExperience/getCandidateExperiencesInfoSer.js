import { apiBase } from "../../../base/apiBase";

export async function getCandidateExperiencesInfoSer() {
    const token = localStorage.getItem("token");

    try {
        const res = await apiBase.get("candidate/experiences", {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }
        );

        const preData = res.data;
        return {
            status: 1,
            message: preData.data
        }
    } catch (error) {
        return {
            status: 0,
            message: error.response?.data
        }
    }
}