import React from "react";
import { useNavigate } from "react-router-dom";

export default function Candidate_dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <main className="flex-1 container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <i className="fas fa-user-circle"></i>
          <span>Dashboard Ứng Viên</span>
        </h2>

        {/* Toolbar */}
        <div className="flex space-x-4 mb-6">
          <a
            onClick={() => navigate("/candidate-profile")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center space-x-2"
          >
            <i className="fas fa-id-card"></i>
            <span>Quản Lý Hồ Sơ</span>
          </a>
          <a
            onClick={() => navigate("/candidate-applications")}
            className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 flex items-center space-x-2"
          >
            <i className="fas fa-tasks"></i>
            <span>Quản Lý Ứng Tuyển</span>
          </a>
        </div>

        {/* Saved Jobs Section */}
        <section className="mt-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <i className="fas fa-bookmark"></i>
            <span>
              Việc Làm Đã Lưu (<span id="savedJobsCount">0</span> công việc)
            </span>
          </h3>

          {/* Search Form */}
          <form className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
            <div className="md:col-span-10">
              <input
                type="text"
                placeholder="Tìm kiếm theo tiêu đề công việc đã lưu..."
                className="w-full border rounded px-3 py-2"
              />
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

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg shadow">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold">
                    Tiêu Đề Công Việc
                  </th>
                  <th className="px-4 py-2 text-left font-semibold">Công Ty</th>
                  <th className="px-4 py-2 text-left font-semibold">Địa Điểm</th>
                  <th className="px-4 py-2 text-left font-semibold">Mức Lương</th>
                  <th className="px-4 py-2 text-left font-semibold">Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan="5"
                    className="text-center px-4 py-6 text-gray-500"
                  >
                    Đang tải danh sách việc làm đã lưu...
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="text-center mt-6">
            {/* Pagination controls sẽ render ở đây */}
          </div>
        </section>
      </main>
    </div>
  );
}