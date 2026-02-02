import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginActionHooks } from "../../hooks/auth/loginActionHooks"

export default function LoginPage() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  await loginActionHooks(form);
};


  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Đăng Nhập</h2>

        {/* Thông báo lỗi */}
        <p
          id="messageContainer"
          className="text-center text-red-500 mb-4 hidden"
        ></p>

        <form id="loginForm" className="space-y-4" onSubmit={handleSubmit}>
          <div className="form-group">
            <label
              htmlFor="usernameInput"
              className="block text-sm font-medium text-gray-700"
            >
              Email / Tên đăng nhập
            </label>
            <input
              type="text"
              id="usernameInput"
              name="username"
              required
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="Email hoặc Tên đăng nhập"
            />
          </div>

          <div className="form-group">
            <label
              htmlFor="passwordInput"
              className="block text-sm font-medium text-gray-700"
            >
              Mật Khẩu
            </label>
            <input
              type="password"
              id="passwordInput"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="Mật khẩu"
              autoComplete="current-password"
            />
          </div>

          <div className="flex justify-end">
            <a
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            id="loginSubmitButton"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition"
          >
            <i className="fas fa-sign-in-alt"></i> Đăng Nhập
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Chưa có tài khoản?{" "}
          <a
            onClick={() => navigate("/register")}
            className="text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            Đăng ký ngay
          </a>
        </p>
      </div>
    </main>
  );
}
