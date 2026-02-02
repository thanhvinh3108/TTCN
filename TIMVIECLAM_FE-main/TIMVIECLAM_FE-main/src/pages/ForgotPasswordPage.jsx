import { useNavigate } from "react-router-dom";
import useForgotPassword from "@/hooks/auth/useForgotPassword";
import { useState } from "react";
import { notify } from "@/utils/Notify";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { mutateAsync: forgotPassword, isLoading } = useForgotPassword();
  const [email, setEmail] = useState("");

  const handleSubmitForgotPassword = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      notify.error("Vui lòng nhập email.");
      return;
    }

    try {
      await forgotPassword(email.trim());

      notify.success("OTP đã được gửi về email. Vui lòng kiểm tra hộp thư.");

      navigate("/reset-password");
    } catch (err) {
      console.error("Gửi yêu cầu thất bại", err);
      notify.error(
        err?.response?.data?.message ||
          "Gửi yêu cầu thất bại. Email có thể không tồn tại."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <main className="grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-4 flex items-center justify-center gap-2">
            <i className="fas fa-lock"></i> Quên Mật Khẩu
          </h2>

          <p className="text-center text-gray-500 mb-5">
            Vui lòng nhập email của bạn để nhận mã OTP đặt lại mật khẩu.
          </p>

          <form onSubmit={handleSubmitForgotPassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="Email đã đăng ký"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
            >
              <i className="fas fa-paper-plane"></i>
              {isLoading ? "Đang gửi..." : "Gửi Yêu Cầu"}
            </button>
          </form>

          <p className="text-center mt-4 text-sm">
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              ← Quay lại Đăng nhập
            </span>
          </p>
        </div>
      </main>
    </div>
  );
}
