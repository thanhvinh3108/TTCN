import { apiBase } from "../../base/apiBase";

export async function updateEmployCompanySer(data) {
  const token = localStorage.getItem("token");

  try {
    const res = await apiBase.put("/employer/profile", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      status: 1,
      data: res.data
    };
  } catch (error) {
    return {
      status: 0,
      message: error.response?.data || "Lỗi không xác định"
    };
  }
}
