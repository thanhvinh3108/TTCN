import React, { useState } from "react";
import useSavedJobs from "@/hooks/job/useGetSaveJobs";
import { Link, useNavigate } from "react-router-dom";
import useDeleteSaveJob from "@/hooks/job/useDeleteSaveJob";

// Component hiển thị khi đang tải (Skeleton)
const JobSkeleton = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse flex gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
        <div className="flex-1 space-y-3">
            <div className="h-6 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="flex gap-3 pt-2">
                <div className="h-8 bg-gray-200 rounded w-20"></div>
                <div className="h-8 bg-gray-200 rounded w-24"></div>
            </div>
        </div>
    </div>
);

// Icon SVG helper (để không phụ thuộc thư viện icon ngoài)
const Icons = {
    Trash: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
    ),
    Location: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
    ),
    Clock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
    ),
    Money: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    )
};

export default function SaveJobPage() {
    const navigate = useNavigate();
    
    // State local để xử lý loading khi xóa từng item (UX tốt hơn)
    const [deletingId, setDeletingId] = useState(null);

    const queryParams = {
        Page: 1,
        PageSize: 10,
        SortBy: "CreatedAt",
        SortOrder: "DESC",
    };

    const { data, isLoading, isError, refetch } = useSavedJobs(queryParams);
    const jobs = data?.data || [];
    const { mutateAsync: deleteSaveJob } = useDeleteSaveJob();

    const handleClickWatchDetail = (jobId) => {
        navigate(`/candidate/detail-job/${jobId}`);
    };

    const handleDelete = async (jobId) => {
        if (window.confirm("Bạn có chắc muốn xóa công việc này khỏi danh sách lưu?")) {
            setDeletingId(jobId);
            try {
                await deleteSaveJob(jobId);
                await refetch(); 
            } catch (error) {
                console.error("Xóa thất bại", error);
            } finally {
                setDeletingId(null);
            }
        }
    };

    // Hàm format lương gọn gàng
    const formatSalary = (min, max, type) => {
        const formatter = new Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: 1 });
        return `${formatter.format(min)} - ${formatter.format(max)} ${type}`;
    };

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="text-red-500 text-5xl mb-4"><i className="fas fa-exclamation-circle"></i></div>
                    <h3 className="text-xl font-bold text-gray-800">Đã có lỗi xảy ra</h3>
                    <p className="text-gray-500 mt-2">Không thể tải danh sách việc làm đã lưu.</p>
                    <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Thử lại</button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 font-sans">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800 flex items-center gap-2">
                            <span className="text-yellow-500 text-4xl">★</span> Việc làm đã lưu
                        </h2>
                        <p className="text-gray-500 mt-1 text-sm">
                            Quản lý các công việc bạn quan tâm và ứng tuyển ngay.
                        </p>
                    </div>
                    {jobs.length > 0 && (
                        <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 text-sm font-medium text-gray-600">
                            Tổng cộng: <span className="text-blue-600 font-bold">{data?.totalCount || jobs.length}</span> công việc
                        </div>
                    )}
                </div>

                {/* Loading State */}
                {isLoading && (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => <JobSkeleton key={i} />)}
                    </div>
                )}

                {/* Empty State */}
                {!isLoading && jobs.length === 0 && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có công việc nào được lưu</h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">
                            Hãy tìm kiếm các công việc phù hợp và nhấn nút "Lưu" để xem lại sau nhé.
                        </p>
                        <Link to="/" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                            Tìm việc ngay
                        </Link>
                    </div>
                )}

                {/* Job List */}
                <div className="space-y-4">
                    {!isLoading && jobs.map((job) => (
                        <div
                            key={job.savedJobID}
                            className="group bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-300 relative"
                        >
                            <div className="flex flex-col sm:flex-row gap-5">
                                {/* Logo */}
                                <div className="flex-shrink-0">
                                    <div className="w-20 h-20 rounded-lg border border-gray-100 overflow-hidden bg-white p-1 flex items-center justify-center">
                                        <img
                                            src={job.companyLogo || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBMIUDIHsG3il6K4mybyJ1yUxQZljVFfa4jQ&s=Logo"}
                                            alt={job.companyName}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 
                                                onClick={() => handleClickWatchDetail(job.jobPostingID)}
                                                className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition cursor-pointer line-clamp-1"
                                                title={job.jobTitle}
                                            >
                                                {job.jobTitle}
                                            </h3>
                                            <p className="text-gray-600 font-medium text-sm mt-0.5">{job.companyName}</p>
                                        </div>
                                        
                                        {/* Status Badge */}
                                        <span className={`flex-shrink-0 ml-2 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${
                                            job.status === "Active" 
                                            ? "bg-green-50 text-green-700 border-green-200" 
                                            : "bg-red-50 text-red-600 border-red-200"
                                        }`}>
                                            {job.status === "Active" ? "Đang tuyển" : "Đã đóng"}
                                        </span>
                                    </div>

                                    {/* Meta info Grid */}
                                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                                            <span className="text-green-600"><Icons.Money /></span>
                                            {formatSalary(job.salaryMin, job.salaryMax, job.salaryType)}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Icons.Location />
                                            <span className="truncate">{job.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600 font-medium">
                                                {job.jobType}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs">
                                            <Icons.Clock />
                                            <span>Hạn: <span className="text-red-500 font-medium">
                                                {new Date(job.applicationDeadline).toLocaleDateString("vi-VN")}
                                            </span></span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions Column (Desktop: Right, Mobile: Bottom) */}
                                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:border-l sm:pl-5 border-gray-100 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0">
                                    <button
                                        onClick={() => handleClickWatchDetail(job.jobPostingID)}
                                        className="flex-1 sm:flex-none w-full sm:w-auto px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition shadow-sm hover:shadow active:scale-95 text-center whitespace-nowrap"
                                    >
                                        Ứng tuyển
                                    </button>
                                    
                                    <button
                                        onClick={() => handleDelete(job.jobPostingID)}
                                        disabled={deletingId === job.jobPostingID}
                                        className="shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition group/del flex items-center gap-2"
                                        title="Xóa khỏi danh sách"
                                    >
                                        {deletingId === job.jobPostingID ? (
                                            <span className="animate-spin h-4 w-4 border-2 border-gray-400 border-t-transparent rounded-full"></span>
                                        ) : (
                                            <>
                                                <Icons.Trash />
                                                <span className="sm:hidden text-sm font-medium">Xóa</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination (Styled) */}
                {data?.totalPages > 1 && (
                    <div className="flex justify-center mt-10">
                        <nav className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm border border-gray-200">
                            <button className="px-3 py-1 text-gray-500 hover:bg-gray-100 rounded disabled:opacity-50">Trước</button>
                            {[...Array(data.totalPages)].map((_, i) => (
                                <button 
                                    key={i} 
                                    className={`w-8 h-8 flex items-center justify-center rounded font-medium ${
                                        data.page === i + 1 
                                        ? "bg-blue-600 text-white" 
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            <button className="px-3 py-1 text-gray-500 hover:bg-gray-100 rounded disabled:opacity-50">Sau</button>
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
}