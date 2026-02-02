import { useState } from "react";
import { validateEmploy } from "@/validate/validateEmploy";
import {registerEmployHooks} from "../../hooks/auth/registerEmployHooks"

export default function Register_Employer() {
  const [form, setForm] = useState({
    FullName: "",
    Email: "",
    Password: "",
    Phone: "",
    DateOfBirth: "",
    Gender: "male",
    address: "",
    CompanyName: "",
    CompanyWebsite: "",
    TaxCode: "",
    ContactPerson: "",
    ContactEmail: "",
    ContactPhone: "",
  });

  const [error, setError] = useState("");
  const [BusinessLicenseFile, setBusinessLicenseFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    setBusinessLicenseFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEmploy(form, BusinessLicenseFile);

    if (validationErrors) {
      setError(validationErrors);
      setTimeout(() => setError(""), 1500);
      return;
    }

    await registerEmployHooks(form,BusinessLicenseFile)
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-white lg:my-4">
      <div className="w-full max-w-3xl shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
          <i className="fas fa-building"></i> Đăng Ký Nhà Tuyển Dụng
        </h2>

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}
        <form
          id="employerRegisterForm"
          className="space-y-6"
          encType="multipart/form-data"
          onSubmit={handleSubmit}
        >
          {/* 1. Thông Tin Đăng Nhập */}
          <h4 className="text-lg font-semibold">1. Thông Tin Đăng Nhập</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="emailInput"
                className="block text-sm font-medium text-gray-700"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="emailInput"
                name="Email"
                required
                value={form.Email}
                onChange={handleChange}
                placeholder="Địa chỉ email"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="passwordInput"
                className="block text-sm font-medium text-gray-700"
              >
                Mật Khẩu <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="passwordInput"
                name="Password"
                required
                value={form.Password}
                onChange={handleChange}
                placeholder="Mật khẩu (tối thiểu 8 ký tự)"
                autoComplete="current-password"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
          </div>

          <hr className="my-2" />

          {/* 2. Thông Tin Người Đại Diện */}
          <h4 className="text-lg font-semibold">2. Thông Tin Người Đại Diện</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullNameInput"
                className="block text-sm font-medium text-gray-700"
              >
                Họ và Tên Người Đại Diện <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullNameInput"
                name="FullName"
                required
                value={form.FullName}
                onChange={handleChange}
                placeholder="Tên Đầy Đủ"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="phoneInput"
                className="block text-sm font-medium text-gray-700"
              >
                Số Điện Thoại <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phoneInput"
                name="Phone"
                required
                value={form.Phone}
                onChange={handleChange}
                placeholder="090-xxx-xxxx"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="dateOfBirthInput"
                className="block text-sm font-medium text-gray-700"
              >
                Ngày Sinh <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="dateOfBirthInput"
                name="DateOfBirth"
                required
                value={form.DateOfBirth}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="genderInput"
                className="block text-sm font-medium text-gray-700"
              >
                Giới Tính <span className="text-red-500">*</span>
              </label>
              <select
                id="genderInput"
                name="Gender"
                required
                value={form.Gender}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
                <option value="other">Khác</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="addressInput"
              className="block text-sm font-medium text-gray-700"
            >
              Địa Chỉ (Người đại diện)
            </label>
            <input
              type="text"
              id="addressInput"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Địa chỉ liên hệ"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <hr className="my-2" />

          {/* 3. Thông Tin Công Ty */}
          <h4 className="text-lg font-semibold">3. Thông Tin Công Ty</h4>
          <div>
            <label
              htmlFor="companyNameInput"
              className="block text-sm font-medium text-gray-700"
            >
              Tên Công Ty <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="companyNameInput"
              name="CompanyName"
              required
              value={form.CompanyName}
              onChange={handleChange}
              placeholder="Tên công ty/doanh nghiệp"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="businessLicenseFileInput"
              className="block text-sm font-medium text-gray-700"
            >
              Giấy Phép Kinh Doanh (File){" "}
              <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              id="businessLicenseFileInput"
              name="BusinessLicenseFile"
              required
              onChange={handleFileChange}
              accept="image/*,application/pdf"
              className="mt-1 block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <small className="text-gray-500">
              Vui lòng tải lên file ảnh hoặc PDF của giấy phép kinh doanh.
            </small>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="companyWebsiteInput"
                className="block text-sm font-medium text-gray-700"
              >
                Website Công Ty
              </label>
              <input
                type="url"
                id="companyWebsiteInput"
                name="CompanyWebsite"
                value={form.CompanyWebsite}
                onChange={handleChange}
                placeholder="https://www.company.com"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="taxCodeInput"
                className="block text-sm font-medium text-gray-700"
              >
                Mã Số Thuế
              </label>
              <input
                type="text"
                id="taxCodeInput"
                name="TaxCode"
                value={form.TaxCode}
                onChange={handleChange}
                placeholder="Mã số thuế doanh nghiệp"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
          </div>

          <hr className="my-2" />

          {/* 4. Thông Tin Liên Hệ (Nếu khác người đại diện) */}
          <h4 className="text-lg font-semibold">
            4. Thông Tin Liên Hệ (Nếu khác người đại diện)
          </h4>
          <div>
            <label
              htmlFor="contactPersonInput"
              className="block text-sm font-medium text-gray-700"
            >
              Người Liên Hệ Khác
            </label>
            <input
              type="text"
              id="contactPersonInput"
              name="ContactPerson"
              value={form.ContactPerson}
              onChange={handleChange}
              placeholder="Tên người liên hệ (ví dụ: bộ phận HR)"
              className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contactEmailInput"
                className="block text-sm font-medium text-gray-700"
              >
                Email Liên Hệ Khác
              </label>
              <input
                type="email"
                id="contactEmailInput"
                name="ContactEmail"
                value={form.ContactEmail}
                onChange={handleChange}
                placeholder="Email liên hệ của công ty"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label
                htmlFor="contactPhoneInput"
                className="block text-sm font-medium text-gray-700"
              >
                Điện Thoại Liên Hệ Khác
              </label>
              <input
                type="tel"
                id="contactPhoneInput"
                name="ContactPhone"
                value={form.ContactPhone}
                onChange={handleChange}
                placeholder="Điện thoại của người/bộ phận liên hệ"
                className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              />
            </div>
          </div>

          <button
            type="submit"
            id="employerRegisterSubmitButton"
            className="w-full mt-2 flex items-center justify-center gap-2 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition"
          >
            <i className="fas fa-paper-plane"></i> Đăng Ký Nhà Tuyển Dụng
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Đã có tài khoản?{" "}
          <a
            href="login.html"
            className="text-indigo-600 hover:text-indigo-800"
          >
            Đăng nhập ngay
          </a>
        </p>
      </div>
    </main>
  );
}
