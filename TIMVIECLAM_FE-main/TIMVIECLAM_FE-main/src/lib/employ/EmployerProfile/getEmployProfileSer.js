import { apiBase } from "../../base/apiBase";

export async function getEmployProfileSer() {
  const token = localStorage.getItem("token");

  try {
    const res = await apiBase.get("/employer/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data.data; // trả data
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
}
