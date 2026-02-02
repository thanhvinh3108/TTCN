import { apiBase } from "../../../base/apiBase";

export async function candidateSkillSer(data) {
    const token = localStorage.getItem("token");

    try {
        await apiBase.put("/candidate/skills", data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return {
            status: 1,
        }

    } catch {
        return {
            status: 0
        }
    }
}

export async function getApplicationInter(jobPostingId) {
    const token = localStorage.getItem("token");

    try {
        const res = await apiBase.get(
            "/applications/my-applications",
            {
                params: {
                    Page: 1,
                    PageSize: 10,
                    JobPostingID: jobPostingId,
                },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return {
            data: res.data.data,
            status: 1,
        };
    } catch (e) {
        return {
            data: e.response?.data,
            status: 0,
        };
    }
}

