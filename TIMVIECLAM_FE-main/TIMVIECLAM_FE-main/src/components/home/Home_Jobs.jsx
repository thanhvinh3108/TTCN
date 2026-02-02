import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Clock, DollarSign, Briefcase, ChevronLeft, ChevronRight, Building2 } from "lucide-react"; // npm install lucide-react

// Hàm format tiền tệ rút gọn (Ví dụ: 10M - 20M)
const formatSalary = (type) => {
  // Đây chỉ là visual, nếu bạn có số salaryMin/Max thì format ở đây
  return type || "Thỏa thuận";
};

export default function Home_Jobs({ jobs, queryParams, totalPages, onPageChange }) {
  const navigate = useNavigate();
  const currentPage = queryParams.Page;

  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const handleClickDetailJob = (jobId) => {
    navigate(`/detail-job/${jobId}`);
  };


  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-blue-600" />
            Việc làm mới nhất
          </h3>
          <p className="text-gray-500 mt-2">Tìm thấy <span className="font-semibold text-blue-600">{jobs.length}</span> cơ hội việc làm phù hợp với bạn.</p>
        </div>
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-xl text-gray-800 font-medium">Chưa tìm thấy công việc nào.</p>
          <p className="text-gray-500">Hãy thử thay đổi từ khóa tìm kiếm.</p>
        </div>
      )}

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div
            key={job.jobPostingID}
            onClick={() => handleClickDetailJob(job.jobPostingID)}
            className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-300 cursor-pointer relative overflow-hidden"
          >
            {/* Hover decorative element */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500 z-0"></div>

            <div className="relative z-10 flex items-start gap-4">
              {/* Logo Placeholder */}
              <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0 shadow-sm">
                {/* Nếu có job.companyLogo thì dùng img, ko thì dùng icon */}
                <Building2 className="w-8 h-8 text-blue-500" />
              </div>

              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1">
                  {job.jobTitle}
                </h4>
                <p className="text-gray-600 font-medium text-sm mb-3 flex items-center gap-1">
                  {job.companyName}
                  {/* Verified icon giả lập */}
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                    <DollarSign className="w-3 h-3 mr-1" />
                    {job.salaryType}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                    <MapPin className="w-3 h-3 mr-1" />
                    {job.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-4 mt-2 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center text-xs text-gray-400">
                <Clock className="w-3.5 h-3.5 mr-1" />
                Hạn nộp: {new Date(job.applicationDeadline).toLocaleDateString("vi-VN")}
              </div>
              <span className="text-sm font-semibold text-blue-600 group-hover:underline flex items-center">
                Xem chi tiết <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12">
          <nav className="inline-flex rounded-xl shadow-sm isolate bg-white p-1 border border-gray-200">
            <button
              disabled={currentPage === 1}
              onClick={() => handlePageClick(currentPage - 1)}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 disabled:opacity-30 disabled:hover:bg-transparent transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="px-4 py-2 text-sm font-semibold text-gray-700 flex items-center">
              Trang {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => handlePageClick(currentPage + 1)}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 disabled:opacity-30 disabled:hover:bg-transparent transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}