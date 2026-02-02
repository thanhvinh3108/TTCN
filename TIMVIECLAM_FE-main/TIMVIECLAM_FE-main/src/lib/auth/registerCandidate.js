import { apiBase } from "../../lib/base/apiBase";

export async function registerCandidate(data) {
  try {
    const res = await apiBase.post("/auth/register/candidate", data);
    return {
      status: 1,
      message: res.data.message,
    };
  } catch (err) {
    return {
      status: 0,
      message: err.response?.data.message,
    };
  }
}
