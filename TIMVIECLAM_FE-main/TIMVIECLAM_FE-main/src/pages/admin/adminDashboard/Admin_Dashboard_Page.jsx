import React from "react";

export default function Admin_Dashboard_Page() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50" data-role="admin">
      {/* Main */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <section>
          <h2 className="text-2xl font-bold mb-6">Tổng Quan Hệ Thống</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-100 p-6 rounded shadow text-center">
              <h4 className="font-semibold">Tổng Ứng Viên</h4>
              <p className="text-3xl font-bold text-blue-600" id="totalCandidates">
                0
              </p>
            </div>
            <div className="bg-green-100 p-6 rounded shadow text-center">
              <h4 className="font-semibold">Tổng Nhà Tuyển Dụng</h4>
              <p className="text-3xl font-bold text-green-600" id="totalEmployers">
                0
              </p>
            </div>
            <div className="bg-yellow-100 p-6 rounded shadow text-center">
              <h4 className="font-semibold">Tổng Tin Tuyển Dụng</h4>
              <p className="text-3xl font-bold text-yellow-600" id="totalJobs">
                0
              </p>
            </div>
          </div>

          <h2 className="text-xl font-semibold mt-10 mb-4">Truy cập nhanh</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="admin-user.html"
              className="bg-gray-100 hover:bg-gray-200 p-6 rounded-lg flex items-center justify-center space-x-2 font-semibold"
            >
              <i className="fa-solid fa-users"></i>
              <span>Quản lý Người dùng</span>
            </a>
            <a
              href="admin-job.html"
              className="bg-gray-100 hover:bg-gray-200 p-6 rounded-lg flex items-center justify-center space-x-2 font-semibold"
            >
              <i className="fa-solid fa-briefcase"></i>
              <span>Quản lý Tin tuyển</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-10 mt-10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
          <div>
            <h4 className="text-xl font-bold mb-2">Fita Job</h4>
            <p className="text-sm mb-4">
              Nền tảng tìm kiếm việc làm uy tín, nơi kết nối các nhà tuyển dụng
              hàng đầu với ứng viên tiềm năng.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="hover:text-white">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Về Fita Job</h4>
            <ul className="space-y-1 text-sm">
              <li>Giới thiệu</li>
              <li>Liên hệ</li>
              <li>Tuyển dụng</li>
              <li>Chính sách bảo mật</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Ứng viên</h4>
            <ul className="space-y-1 text-sm">
              <li>Tìm việc làm</li>
              <li>Tạo hồ sơ</li>
              <li>Mẹo phỏng vấn</li>
              <li>Câu hỏi thường gặp</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Nhà tuyển dụng</h4>
            <ul className="space-y-1 text-sm">
              <li>Đăng tin tuyển dụng</li>
              <li>Quản lý hồ sơ</li>
              <li>Bảng giá dịch vụ</li>
              <li>Hỗ trợ</li>
            </ul>
          </div>
        </div>

        <div className="text-center text-sm mt-8 border-t border-gray-700 pt-4">
          <p>&copy; 2025 Fita Job. Bảo lưu mọi quyền.</p>
        </div>
      </footer>
    </div>
  );
}
