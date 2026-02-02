import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Đăng Ký Tài Khoản Mới
        </h2>

        <div id="role-selection-modal">
          <p className="text-center mb-5">
            Bạn muốn đăng ký với vai trò gì?
          </p>

          <div className="space-y-4">
            <Link to="/register-candidate"
              className="cursor-pointer w-full flex flex-col items-center justify-center gap-2 border border-gray-300 rounded-md p-4 text-gray-700 hover:bg-indigo-50 hover:border-indigo-500 transition"
            >
              <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                <i className="fas fa-user"></i> Ứng Viên Tìm Việc
              </div>
              <p className="text-sm text-gray-500">
                Tìm kiếm, nộp hồ sơ, quản lý việc làm.
              </p>
            </Link>

            <Link to="/register-employer"
              className="cursor-pointer w-full flex flex-col items-center justify-center gap-2 border border-gray-300 rounded-md p-4 text-gray-700 hover:bg-indigo-50 hover:border-indigo-500 transition"
            >
              <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                <i className="fas fa-building"></i> Nhà Tuyển Dụng
              </div>
              <p className="text-sm text-gray-500">
                Đăng tin tuyển dụng, tìm kiếm hồ sơ ứng viên.
              </p>
            </Link>
          </div>

          <p className="text-center mt-4 text-sm">
            Đã có tài khoản?{" "}
            <Link to="/login"
              className="text-indigo-600 hover:text-indigo-800 cursor-pointer"
            >
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
