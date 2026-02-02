import React, { useState } from "react";
import useGetJobApplications from "@/hooks/job/useGetJobApplication";
import Loading from "@/utils/Loading";
import { useDeleteApplication } from "@/hooks/candidate/application/useDeleteApplicationById";
import { notify } from "@/utils/Notify";
import { useNavigate } from "react-router-dom";
import { apiBase, apiUrl } from "@/lib/base/apiBase";
// Component Skeleton (hiển thị khi loading)
const ApplicationSkeleton = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-md"></span>
            </div>
            <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <span className="inline-block mt-3 px-3 py-1 bg-gray-200 rounded-md"></span>
            </div>
            <div className="flex justify-end">
                <div className="h-8 bg-gray-200 rounded w-20"></div>
            </div>
        </div>
    </div>
);



// Helper function để định dạng ngày tháng
const formatDate = (dateString) => {
    if (!dateString) return "Chưa rõ";
    return new Date(dateString).toLocaleDateString("vi-VN");
};

export default function Candidate_applications() {
    const navigate = useNavigate();
    const [deletingId, setDeletingId] = useState(null); // Track ID đang xóa
    const [showInterview, setShowInterview] = useState(null);

    const queryParams = {
        Page: 1,
        PageSize: 10,
        Status: "",
        SortBy: "CreatedAt",
        SortOrder: "desc",
    };

    const { data, isError, isLoading, refetch } = useGetJobApplications(queryParams);
    const { mutateAsync: deleteApplication } = useDeleteApplication();

    const applications = data?.data || [];

    const handleClickWatchDetail = (jobId) => {
        navigate(`/detail-job/${jobId}`);
    };

    const handleDeleteApplication = async (applicationId) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa hồ sơ ứng tuyển này?")) {
            return;
        }
        setDeletingId(applicationId);
        try {
            await deleteApplication(applicationId);
            notify.success("Xóa hồ sơ thành công!");
            await refetch(); // Refresh list sau khi xóa
        } catch (error) {
            console.error("Lỗi xóa hồ sơ:", error);
            notify.error("Đã có lỗi xảy ra khi xóa.");
        } finally {
            setDeletingId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-5xl mx-auto px-6 space-y-6">
                    <h2 className="text-3xl font-bold text-gray-800">Hồ Sơ Ứng Tuyển</h2>
                    {[...Array(3)].map((_, index) => (
                        <ApplicationSkeleton key={index} />
                    ))}
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="text-red-500 text-5xl mb-4"><i className="fas fa-exclamation-circle"></i></div>
                    <h3 className="text-xl font-bold text-gray-800">Đã có lỗi xảy ra</h3>
                    <p className="text-gray-500 mt-2">Không thể tải danh sách hồ sơ ứng tuyển.</p>
                    <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Thử lại</button>
                </div>
            </div>
        );
    }

    console.log(applications)
    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-5xl mx-auto px-6">

                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Hồ Sơ Ứng Tuyển</h2>
                    <p className="text-gray-600 mt-2">
                        Theo dõi các công việc bạn đã ứng tuyển và trạng thái xử lý hồ sơ.
                    </p>
                </div>

                {/* Empty State */}
                {applications.length === 0 && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                        <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012 2h2a2 2 0 012-2m-2 16h2m-4 0h2m-4 0h2m-4 0h2"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Bạn chưa ứng tuyển công việc nào</h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">
                            Hãy tìm kiếm những công việc phù hợp và ứng tuyển ngay nhé.
                        </p>
                        <button onClick={() => navigate("/")} className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                            Tìm việc ngay
                        </button>
                    </div>
                )}

                {/* List */}
                <div className="space-y-6">
                    {applications.map((app) => (
                        <div
                            key={app.applicationID}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">

                                {/* LEFT: Job Info */}
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 truncate">{app.jobTitle}</h3>
                                    <p className="text-gray-600 text-sm mt-1">
                                        {app.companyName} • {app.location}
                                    </p>
                                    <span className="inline-block mt-3 px-3 py-1 text-sm rounded-md font-medium bg-blue-50 text-blue-700">
                                        {app.jobType}
                                    </span>
                                </div>

                                {/* MIDDLE: Status + Date */}
                                {/* MIDDLE: Status + Date */}
                                <div className="flex flex-col items-center justify-center gap-2 text-center">

                                    {/* Ngày nộp */}
                                    <p className="text-gray-500 text-sm">
                                        Ngày nộp
                                        <br />
                                        <span className="font-medium text-gray-700">
                                            {formatDate(app.appliedAt)}
                                        </span>
                                    </p>

                                    {/* Trạng thái */}
                                    <span
                                        className={`px-3 py-1 text-sm rounded-full font-medium ${app.status === "Submitted"
                                            ? "bg-yellow-100 text-yellow-800"
                                            : app.status === "Reviewing"
                                                ? "bg-blue-100 text-blue-800"
                                                : app.status === "Rejected"
                                                    ? "bg-red-100 text-red-800"
                                                    : app.status === "Interviewed"
                                                        ? "bg-purple-100 text-purple-800"
                                                        : "bg-green-100 text-green-800"
                                            }`}
                                    >
                                        {app.status === "Submitted"
                                            ? "Đã nộp"
                                            : app.status === "Reviewing"
                                                ? "Đang xem xét"
                                                : app.status === "Rejected"
                                                    ? "Bị từ chối"
                                                    : app.status === "Interviewed"
                                                        ? "Mời phỏng vấn"
                                                        : "Đã trúng tuyển"}
                                    </span>

                                    {/* Nút lịch hẹn */}
                                    {app.status === "Interviewed" && (
                                        <button
                                            onClick={() => setShowInterview(app)}
                                            className="mt-1 px-4 py-1.5 text-sm font-medium text-purple-700 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
                                        >
                                            📅 Lịch hẹn
                                        </button>
                                    )}
                                </div>


                                {/* RIGHT: Actions */}
                                <div className="flex items-center justify-start md:justify-end gap-2">
                                    <a
                                        href={`${apiUrl}` + app.cvFilePath}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                                    >
                                        Xem CV
                                    </a>
                                    <button
                                        onClick={() => handleClickWatchDetail(app.jobPostingID)}
                                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                                    >
                                        Chi tiết
                                    </button>
                                    <button
                                        onClick={() => handleDeleteApplication(app.applicationID)}
                                        disabled={deletingId === app.applicationID}
                                        className={`px-4 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition flex items-center justify-center ${deletingId === app.applicationID ? 'opacity-50 cursor-wait' : ''}`}
                                    >
                                        {deletingId === app.applicationID ? (
                                            <span className="animate-spin h-5 w-5 border-2 border-red-500 border-t-transparent rounded-full"></span>
                                        ) : (
                                            "Xóa"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {data?.totalPages > 1 && (
                    <div className="flex justify-center mt-10">
                        <nav className="inline-flex rounded-md shadow-sm" aria-label="Pagination">
                            <button
                                className="relative inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 focus:z-10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={data.page === 1}
                            >
                                Trước
                            </button>
                            <span className="relative inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300  hover:bg-gray-50 focus:z-10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                                Trang {data.page} / {data.totalPages}
                            </span>
                            <button
                                className="relative inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 focus:z-10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={data.page === data.totalPages}
                            >
                                Sau
                            </button>
                        </nav>
                    </div>
                )}
            </div>
            {showInterview && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-lg">
                        <h3 className="text-xl font-bold text-purple-700 mb-4">
                            📅 Chi tiết lịch phỏng vấn
                        </h3>

                        <div className="space-y-2 text-sm text-gray-700">
                            <p>
                                <strong>Vị trí:</strong> {showInterview.jobTitle}
                            </p>
                            <p>
                                <strong>Thời gian:</strong>{" "}
                                {new Date(showInterview.interviewDate).toLocaleString("vi-VN")}
                            </p>
                            <p>
                                <strong>Địa điểm:</strong>{" "}
                                {showInterview.interviewLocation || "Online"}
                            </p>

                            {showInterview.interviewMeetingLink && (
                                <a
                                    href={showInterview.interviewMeetingLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-purple-700 underline mt-2"
                                >
                                    👉 Tham gia phòng phỏng vấn
                                </a>
                            )}

                            {showInterview.interviewNotes && (
                                <p className="italic text-gray-500 mt-2">
                                    📝 {showInterview.interviewNotes}
                                </p>
                            )}
                        </div>

                        <div className="mt-6 text-right">
                            <button
                                onClick={() => setShowInterview(null)}
                                className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}