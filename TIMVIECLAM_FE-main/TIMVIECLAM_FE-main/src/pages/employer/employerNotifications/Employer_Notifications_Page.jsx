import React from "react";

export default function Employer_Notifications_Page() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 flex-1">

      {/* Main */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <i className="fas fa-bell"></i>
          <span>Danh Sách Thông Báo</span>
        </h2>

        {/* Toolbar */}
        <div className="flex space-x-4 mb-6">
          <button className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 flex items-center space-x-2">
            <i className="fas fa-check-double"></i>
            <span>Đánh dấu đã đọc tất cả</span>
          </button>
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex items-center space-x-2">
            <i className="fas fa-trash-alt"></i>
            <span>Xóa tất cả</span>
          </button>
        </div>

        {/* Filter Form */}
        <form className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
          <div className="md:col-span-4">
            <select className="w-full border rounded px-3 py-2">
              <option value="">Tất cả</option>
              <option value="false">Chưa đọc</option>
              <option value="true">Đã đọc</option>
            </select>
          </div>
          <div className="md:col-span-6">
            <input
              type="text"
              placeholder="Lọc theo Loại thông báo (ví dụ: JOB_ALERT)"
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 flex items-center justify-center space-x-2"
            >
              <i className="fas fa-filter"></i>
              <span>Lọc</span>
            </button>
          </div>
        </form>

        {/* Notifications List */}
        <div className="space-y-4">
          <div className="bg-white shadow rounded p-4">
            <p className="text-center text-gray-500">
              Đang tải danh sách thông báo...
            </p>
          </div>
        </div>

        {/* Pagination */}
        <div className="text-center mt-6">
          {/* Pagination controls sẽ render ở đây */}
        </div>
      </main>
    </div>
  );
}
