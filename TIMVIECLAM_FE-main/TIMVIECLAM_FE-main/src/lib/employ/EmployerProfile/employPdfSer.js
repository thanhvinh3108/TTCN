import { apiBase } from "../../base/apiBase";

export async function employPdfSer(file) {
    try {
        const token = localStorage.getItem("token");

        const formData = new FormData();
        formData.append("licenseFile", file); 

        const res = await apiBase.put(
            "/employer/license",
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            }
        );

        return {
            status: 1,
            message: res.data,
        };

    } catch (error) {
        return {
            status: 0,
            message: error.response?.data,
        };
    }
}
