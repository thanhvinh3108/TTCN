import axios from "axios";

export const apiBase = axios.create({
    baseURL: "https://localhost:3412/api",
    withCredentials: true,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Thêm token nếu có
apiBase.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor response
apiBase.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const data = error.response?.data;

        if (data) {
            console.error("Chi tiết lỗi từ backend:", data);
        }

        // Không redirect tự động với 401
        if (status === 401) {
            console.warn("Unauthorized – token hết hạn hoặc chưa login");
            // Xóa token nhưng không redirect
            localStorage.removeItem("token");
        }

        if (status === 403) {
            console.warn("Forbidden – không đủ quyền truy cập");
        }

        return Promise.reject(error);
    }
);
