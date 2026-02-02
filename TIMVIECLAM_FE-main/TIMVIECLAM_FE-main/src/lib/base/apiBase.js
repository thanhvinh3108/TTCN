import axios from "axios";

export const apiBase = axios.create({
  baseURL: "https://localhost:3412/api",
  //baseURL: "https://ironhandedly-cerebrovisceral-milagros.ngrok-free.dev/api",
  withCredentials: true,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiUrl = "https://localhost:3412";
// export const baseUrl: "https://ironhandedly-cerebrovisceral-milagros.ngrok-free.dev/api";

apiBase.interceptors.response.use(
  (res) => res,
  (err) => {

    const data = err.response?.data;
    if (data) {
      console.error("Chi tiết lỗi từ trả vể:", data);
    }
    return Promise.reject(err);
  }
);

