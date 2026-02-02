import { useState } from "react";
import { valiRegisCandy } from "@/validate/valiRegisCandy";
import registerCandidateHooks from "../../hooks/auth/registerCandidateHooks";
import { Link } from "react-router-dom";

export default function Register_Candidate_Page() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    dateOfBirth: "",
    password: "",
    gender: "male",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = valiRegisCandy(form);
    if (validationError) {
      setError(validationError);
      setTimeout(() => setError(""), 1500);
      return;
    }
    await registerCandidateHooks(form);
  };

  return (
    <main className="flex items-center justify-center min-h-screen  bg-white lg:my-6">
      <div className="w-full max-w-lg shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-3">
          Đăng Ký Ứng Viên
        </h2>

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}
        <p
          id="messageContainer"
          className="text-center text-red-500 mb-4 hidden"
        ></p>

        <form
          id="candidateRegisterForm"
          className="space-y-4"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="fullNameInput"
              className="block text-sm font-medium text-gray-700"
            >
              Họ và Tên
            </label>
            <input
              type="text"
              id="fullNameInput"
              name="fullName"
              required
              placeholder="Tên Đầy Đủ"
              value={form.fullName}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <div>
            <label
              htmlFor="emailInput"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="emailInput"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="Địa chỉ email"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <div>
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
              placeholder="Mật khẩu (tối thiểu 8 ký tự)"
              autoComplete="current-password"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <div>
            <label
              htmlFor="phoneNumberInput"
              className="block text-sm font-medium text-gray-700"
            >
              Số Điện Thoại
            </label>
            <input
              type="tel"
              id="phoneNumberInput"
              name="phoneNumber"
              required
              value={form.phoneNumber}
              onChange={handleChange}
              placeholder="090-xxx-xxxx"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <div>
            <label
              htmlFor="dateOfBirthInput"
              className="block text-sm font-medium text-gray-700"
            >
              Ngày Sinh
            </label>
            <input
              type="date"
              id="dateOfBirthInput"
              name="dateOfBirth"
              required
              value={form.dateOfBirth}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <div>
            <label
              htmlFor="genderInput"
              className="block text-sm font-medium text-gray-700"
            >
              Giới Tính
            </label>
            <select
              id="genderInput"
              name="gender"
              required
              value={form.gender}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            >
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="other">Khác</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="addressInput"
              className="block text-sm font-medium text-gray-700"
            >
              Địa Chỉ
            </label>
            <input
              type="text"
              id="addressInput"
              name="address"
              placeholder="Địa chỉ hiện tại"
              value={form.address}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
            />
          </div>

          <button
            type="submit"
            id="candidateRegisterSubmitButton"
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition"
          >
            <i className="fas fa-user-plus"></i> Đăng Ký Ứng Viên
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Đã có tài khoản?{" "}
          <Link to="/login"
            className="text-indigo-600 hover:text-indigo-800"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </main>
  );
}
