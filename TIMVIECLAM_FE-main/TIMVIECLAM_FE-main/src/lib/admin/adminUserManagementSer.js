import { apiBase } from "../base/apiBase";

const getAuthHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`
});


export async function getAllUsersSer() {
  try {
    const res = await apiBase.get("/users", {
      headers: getAuthHeader()
    });
    
    return res.data;
  } catch (error) {
    console.error("getAllUsersSer error:", error);
    return {
      isSuccess: false,
      message:  error?. response?.data?.message || "Không thể lấy danh sách người dùng"
    };
  }
}

export async function deleteUserSer(id, data) {
  try {
    // Validate required fields
    if (!data || !data.status || !data.reason) {
      return {
        isSuccess: false,
        message: "Vui lòng cung cấp trạng thái và lý do xóa"
      };
    }

    const res = await apiBase. delete(`/users/${id}`, {
      headers: {
        ...getAuthHeader(),
        "Content-Type": "application/json"
      },
      data
    });

    return res.data;
  } catch (error) {
    console.error("deleteUserSer error:", error);
    return {
      isSuccess: false,
      message: error?.response?.data?.message || "Xóa người dùng thất bại"
    };
  }
}

export async function updateUserSer(id, data) {
  try {
    const res = await apiBase.put(`/users/${id}`, data, {
      headers: {
        ...getAuthHeader(),
        "Content-Type": "application/json"
      }
    });

    return res.data;
  } catch (error) {
    console.error("updateUserSer error:", error);
    return {
      isSuccess: false,
      message: error?.response?.data?.message || "Cập nhật người dùng thất bại"
    };
  }
}


export async function updateStatusUserSer(id, data) {
  try {
    const res = await apiBase.patch(`/users/${id}/status`, data, {
      headers: {
        ...getAuthHeader(),
        "Content-Type": "application/json"
      }
    });

    return res.data;
  } catch (error) {
    console.error("updateStatusUserSer error:", error);
    return {
      isSuccess:  false,
      message: error?. response?.data?.message || "Cập nhật trạng thái thất bại"
    };
  }
}