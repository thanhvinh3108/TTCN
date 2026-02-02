import React from "react"
import { X, Calendar, MapPin, Briefcase, FileText, Building, Mail, Phone, User, Clock, MessageSquare, Link as LinkIcon } from "lucide-react"
import { apiUrl } from "@/lib/base/apiBase"

const formatDate = (dateString) => {
    if (!dateString) return "Chưa có thông tin"
    return new Date(dateString).toLocaleString("vi-VN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
}

const getStatusInfo = (status) => {
    const statusMap = {
        Submitted: { label: "Đã nộp", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
        Reviewing: { label: "Đang xem xét", color: "bg-blue-100 text-blue-800 border-blue-200" },
        Shortlisted: { label: "Lọt vòng sơ tuyển", color: "bg-purple-100 text-purple-800 border-purple-200" },
        Interviewed: { label: "Đã phỏng vấn", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
        Accepted: { label: "Đã trúng tuyển", color: "bg-green-100 text-green-800 border-green-200" },
        Rejected: { label: "Bị từ chối", color: "bg-red-100 text-red-800 border-red-200" },
    }
    return statusMap[status] || { label: status, color: "bg-gray-100 text-gray-800 border-gray-200" }
}

export default function ApplicationDetailModal({ isOpen, onClose, application }) {
    if (!isOpen || !application) return null

    const statusInfo = getStatusInfo(application.status)

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 flex justify-between items-center rounded-t-2xl z-10">
                    <h2 className="text-2xl font-bold">Chi tiết đơn ứng tuyển</h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/20 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Status Badge */}
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{application.jobTitle}</h3>
                            <p className="text-gray-600 flex items-center gap-2">
                                <Building className="w-4 h-4" />
                                {application.companyName}
                            </p>
                        </div>
                        <span className={`px-4 py-2 rounded-full font-semibold border ${statusInfo.color}`}>
                            {statusInfo.label}
                        </span>
                    </div>

                    {/* Job Information */}
                    <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                        <h4 className="font-semibold text-lg text-gray-900 mb-3">Thông tin công việc</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-blue-600" />
                                <div>
                                    <p className="text-sm text-gray-500">Địa điểm</p>
                                    <p className="font-medium text-gray-900">{application.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Briefcase className="w-5 h-5 text-blue-600" />
                                <div>
                                    <p className="text-sm text-gray-500">Loại hình</p>
                                    <p className="font-medium text-gray-900">{application.jobType}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Candidate Information */}
                    <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                        <h4 className="font-semibold text-lg text-gray-900 mb-3">Thông tin ứng viên</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {application.candidateName && (
                                <div className="flex items-center gap-3">
                                    <User className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm text-gray-500">Họ và tên</p>
                                        <p className="font-medium text-gray-900">{application.candidateName}</p>
                                    </div>
                                </div>
                            )}
                            {application.candidateEmail && (
                                <div className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-medium text-gray-900">{application.candidateEmail}</p>
                                    </div>
                                </div>
                            )}
                            {application.candidatePhone && (
                                <div className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm text-gray-500">Số điện thoại</p>
                                        <p className="font-medium text-gray-900">{application.candidatePhone}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                        <h4 className="font-semibold text-lg text-gray-900 mb-3">Thời gian</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                                <div>
                                    <p className="text-sm text-gray-500">Ngày nộp đơn</p>
                                    <p className="font-medium text-gray-900">{formatDate(application.appliedAt)}</p>
                                </div>
                            </div>
                            {application.reviewedAt && (
                                <div className="flex items-start gap-3">
                                    <Clock className="w-5 h-5 text-green-600 mt-0.5" />
                                    <div>
                                        <p className="text-sm text-gray-500">Ngày xem xét</p>
                                        <p className="font-medium text-gray-900">{formatDate(application.reviewedAt)}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Cover Letter */}
                    {application.coverLetter && (
                        <div className="bg-gray-50 rounded-xl p-5">
                            <h4 className="font-semibold text-lg text-gray-900 mb-3 flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-blue-600" />
                                Thư xin việc
                            </h4>
                            <p className="text-gray-700 whitespace-pre-wrap">{application.coverLetter}</p>
                        </div>
                    )}

                    {/* Interview Information */}
                    {application.interviewDate && (
                        <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                            <h4 className="font-semibold text-lg text-blue-900 mb-3 flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                Thông tin phỏng vấn
                            </h4>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
                                    <div>
                                        <p className="text-sm text-blue-700">Thời gian phỏng vấn</p>
                                        <p className="font-medium text-blue-900">{formatDate(application.interviewDate)}</p>
                                    </div>
                                </div>
                                {application.interviewLocation && (
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-blue-700">Địa điểm</p>
                                            <p className="font-medium text-blue-900">{application.interviewLocation}</p>
                                        </div>
                                    </div>
                                )}
                                {application.interviewMeetingLink && (
                                    <div className="flex items-start gap-3">
                                        <LinkIcon className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-blue-700">Link họp</p>
                                            <a
                                                href={application.interviewMeetingLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-medium text-blue-600 hover:underline break-all"
                                            >
                                                {application.interviewMeetingLink}
                                            </a>
                                        </div>
                                    </div>
                                )}
                                {application.interviewNotes && (
                                    <div className="flex items-start gap-3">
                                        <MessageSquare className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm text-blue-700">Ghi chú</p>
                                            <p className="font-medium text-blue-900 whitespace-pre-wrap">{application.interviewNotes}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Employer Notes */}
                    {application.employerNotes && (
                        <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
                            <h4 className="font-semibold text-lg text-amber-900 mb-3 flex items-center gap-2">
                                <MessageSquare className="w-5 h-5" />
                                Ghi chú từ nhà tuyển dụng
                            </h4>
                            <p className="text-amber-900 whitespace-pre-wrap">{application.employerNotes}</p>
                        </div>
                    )}

                    {/* CV Download */}
                    {application.cvFilePath && (
                        <div className="flex justify-center">
                            <a
                                href={`${apiUrl}${application.cvFilePath}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg"
                            >
                                <FileText className="w-5 h-5" />
                                Xem CV đã nộp
                            </a>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end border-t rounded-b-2xl">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-medium"
                    >
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    )
}
