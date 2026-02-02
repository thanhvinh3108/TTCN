import { useQuery } from "@tanstack/react-query"
import { apiBase } from "@/lib/base/apiBase"

const getApplicationDetail = async (applicationId) => {
    const token = localStorage.getItem("token")
    const response = await apiBase.get(`/api/applications/${applicationId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return response.data
}

export const useGetApplicationDetail = (applicationId) => {
    return useQuery({
        queryKey: ["applicationDetail", applicationId],
        queryFn: () => getApplicationDetail(applicationId),
        enabled: !!applicationId,
    })
}
