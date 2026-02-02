import React from "react";

export default function Employer_Dashboard_Page() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Main */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <i className="fas fa-chart-line"></i>
          <span>Dashboard Nhà Tuyển Dụng</span>
        </h2>

        {/* Toolbar */}
        <div className="flex space-x-4 mb-6">
          <a
            href="employer-post.html"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center space-x-2"
          >
            <i className="fas fa-plus-circle"></i>
            <span>Đăng Tin Mới</span>
          </a>
          <a
            href="employer-applications.html"
            className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 flex items-center space-x-2"
          >
            <i className="fas fa-users"></i>
            <span>Hồ Sơ Ứng Tuyển</span>
          </a>
          <a
            href="employer-profile.html"
            className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 flex items-center space-x-2"
          >
            <i className="fas fa-id-card"></i>
            <span>Quản lý Hồ sơ CT</span>
          </a>
        </div>

        {/* Search & Filter */}
        <div className="mt-8 mb-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <i className="fas fa-clipboard-list"></i>
            <span>Danh Sách Tin Đăng Của Tôi</span>
          </h3>
          <form className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8">
              <input
                type="text"
                placeholder="Tìm kiếm theo tiêu đề..."
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="md:col-span-2">
              <select className="w-full border rounded px-3 py-2">
                <option value="">Tất cả trạng thái</option>
                <option value="Active">Đang hoạt động</option>
                <option value="Closed">Đã đóng</option>
                <option value="Draft">Bản nháp</option>
                <option value="Pending">Chờ duyệt</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 flex items-center justify-center space-x-2"
              >
                <i className="fas fa-search"></i>
                <span>Tìm</span>
              </button>
            </div>
          </form>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">Tiêu Đề</th>
                <th className="px-4 py-2 text-left font-semibold">Lượt Xem</th>
                <th className="px-4 py-2 text-left font-semibold">Hạn Nộp</th>
                <th className="px-4 py-2 text-left font-semibold">Trạng Thái</th>
                <th className="px-4 py-2 text-left font-semibold">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="5" className="text-center px-4 py-6 text-gray-500">
                  Đang tải danh sách tin đăng...
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="text-center mt-6">
          {/* Pagination controls sẽ render ở đây */}
        </div>
      </main>
    </div>
  );
}
