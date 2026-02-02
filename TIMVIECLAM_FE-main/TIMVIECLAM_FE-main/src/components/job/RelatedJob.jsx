import React from "react";
import { Link } from "react-router-dom";

export default function RelatedJobsSmall({ jobs, isLoading, isError }) {
  // Style chung cho box để khớp với JobDetailsPage
  const boxStyle = "bg-white rounded-lg shadow-sm p-6 border border-gray-100 mt-6";

  if (isLoading)
    return (
      <div className={boxStyle}>
        <p className="text-gray-500 text-sm text-center">Đang tải việc làm liên quan...</p>
      </div>
    );

  if (isError) return null; // Ẩn luôn nếu lỗi để đỡ rối giao diện

  if (!jobs || jobs.length === 0) return null;

  return (
    <div className={boxStyle}>
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
        Việc làm liên quan
      </h3>

      <ul className="space-y-4">
        {jobs.map((job) => (
          <li key={job.jobPostingID} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
            {/* Truyền state để trang chi tiết nhận được jobId mới */}
            <Link
              to={`/detail-job/${job.jobPostingID}`}
              state={{ jobId: job.jobPostingID }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} // Cuộn lên đầu khi bấm
              className="flex items-start gap-3 group"
            >
              {/* Logo */}
              <div className="w-12 h-12 shrink-0 border rounded p-1 bg-white">
                <img
                  src={job.companyLogo || "https://via.placeholder.com/40"}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {job.jobTitle}
                </p>
                <p className="text-xs text-gray-500 mt-1 truncate">
                  {job.companyName}
                </p>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                  <span className="bg-gray-100 px-2 py-0.5 rounded">{job.location}</span>
                  <span className="text-green-600 font-medium">{job.salaryType === 'Thỏa thuận' ? 'Thỏa thuận' : `${job.salaryMin} - ${job.salaryMax}`}</span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}