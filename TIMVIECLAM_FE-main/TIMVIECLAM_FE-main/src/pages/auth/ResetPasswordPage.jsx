import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useResetPassword from "@/hooks/auth/useResetPassword";
import { notify } from "@/utils/Notify";

export default function ResetPasswordPage() {
  const { mutateAsync: resetPassword, isLoading } = useResetPassword();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const handleClickResetPassword = async (e) => {
    e.preventDefault();

    // ================= VALIDATE =================
    if (!email.trim()) {
      notify.error("Vui lòng nhập email.");
      return;
    }

    if (!otp.trim()) {
      notify.error("Vui lòng nhập mã OTP.");
      return;
    }

    if (newPassword.length < 6) {
      notify.error("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      notify.error("Mật khẩu mới và xác nhận mật khẩu không khớp.");
      return;
    }

    // ================= CALL API =================
    try {
      await resetPassword({
        email: email.trim(),
        otp: otp.trim(),
        newPassword: newPassword,
      });

      notify.success("Đặt lại mật khẩu thành công! Vui lòng đăng nhập lại.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.error("Đặt lại mật khẩu thất bại", err);
      notify.error(
        err?.response?.data?.message ||
          "OTP không hợp lệ hoặc đã hết hạn. Vui lòng thử lại."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <main className="grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-4 flex items-center justify-center gap-2">
            <i className="fas fa-key"></i> Đặt Lại Mật Khẩu
          </h2>

          <p className="text-center text-gray-500 mb-5">
            Nhập email, mã OTP và mật khẩu mới để đặt lại mật khẩu.
          </p>

          <form onSubmit={handleClickResetPassword} className="space-y-4">
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="Nhập email của bạn"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            {/* OTP */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mã OTP
              </label>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                type="text"
                required
                placeholder="Nhập mã OTP gửi về email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            {/* NEW PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mật khẩu mới
              </label>
              <input
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                type="password"
                required
                placeholder="Nhập mật khẩu mới"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Xác nhận mật khẩu mới
              </label>
              <input
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                type="password"
                required
                placeholder="Nhập lại mật khẩu mới"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
            >
              <i className="fas fa-check"></i>
              {isLoading ? "Đang xử lý..." : "Đặt Lại Mật Khẩu"}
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
