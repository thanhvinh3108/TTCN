import { useEffect, useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
    Mail,
    Phone,
    Calendar,
    Briefcase,
    FileText,
    ExternalLink,
    User,
    Loader2,
    CheckCircle2,
    Clock,
    Star,
    XCircle,
} from "lucide-react"
import employerApplyStore from "@/store/employer/employerApplyStore"
import { updateEmployerApplyStatusAndNoteHooks } from "@/hooks/employ/employApply/employApplyJobsHooks"
import { baseUrlServer } from "@/store/baseURl"
import ScheduleInterviewModal from "./ScheduleInterviewModal"

export default function ApplicationDetailModal({ isOpen, onClose }) {
    const application = employerApplyStore((state) => state.detailedProfile)
    const isLoading = employerApplyStore((state) => state.loading)

    const [status, setStatus] = useState("")
    const [notes, setNotes] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [openModalInterView, setOpenModalInterView] = useState(false)

    useEffect(() => {
        if (application) {
            setStatus(application.status || "Submitted")
            setNotes(application.employerNotes || "")
        }
    }, [application])

    const handleSave = async () => {
        if (!application) return
        setIsSubmitting(true)
        try {
            await updateEmployerApplyStatusAndNoteHooks(application.applicationID, {
                status,
                employerNotes: notes,
            })
            window.location.reload()
            onClose()
        } finally {
            setIsSubmitting(false)
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return "Chưa có dữ liệu"
        return new Date(dateString).toLocaleDateString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
    }

    const getStatusConfig = (currentStatus) => {
        const configs = {
            Submitted: {
                color: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
                icon: Clock,
                label: "Mới gửi",
            },
            Reviewing: {
                color:
                    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
                icon: FileText,
                label: "Đang xem xét",
            },
            Shortlisted: {
                color:
                    "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800",
                icon: Star,
                label: "Lọt vòng",
            },
            Interviewed: {
                color:
                    "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-800",
                icon: User,
                label: "Đã phỏng vấn",
            },
            Accepted: {
                color:
                    "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
                icon: CheckCircle2,
                label: "Đã chấp nhận",
            },
            Rejected: {
                color: "bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
                icon: XCircle,
                label: "Từ chối",
            },
        }
        return configs[currentStatus] || { color: "bg-gray-100 text-gray-600", icon: Clock, label: currentStatus }
    }

    const statusConfig = getStatusConfig(application?.status)
    const StatusIcon = statusConfig.icon

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                {isLoading ? (
                    <div className="space-y-4 py-8">
                        <div className="h-20 w-20 rounded-full bg-muted animate-pulse mx-auto" />
                        <div className="h-6 w-48 bg-muted rounded animate-pulse mx-auto" />
                        <div className="h-32 bg-muted rounded animate-pulse" />
                    </div>
                ) : application ? (
                    <>
                        <DialogHeader>
                            <div className="flex items-center justify-between">
                                <DialogTitle className="text-xl font-bold">Chi tiết hồ sơ ứng tuyển</DialogTitle>
                                <Badge variant="outline" className={`${statusConfig.color} px-3 py-1 border`}>
                                    <StatusIcon className="h-3.5 w-3.5 mr-1.5" />
                                    {statusConfig.label}
                                </Badge>
                            </div>
                            <DialogDescription className="text-sm flex items-center gap-2 flex-wrap">
                                <span>Mã hồ sơ #{application.applicationID}</span>
                                <span>•</span>
                                <span>Nộp ngày {formatDate(application.appliedAt)}</span>
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-6 py-4">
                            {/* Avatar and Name */}
                            <div className="flex flex-col items-center gap-3 pb-4 border-b">
                                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center overflow-hidden">
                                    {application.candidateAvatar ? (
                                        <img
                                            src={baseUrlServer + application.candidateAvatar || "/placeholder.svg"}
                                            alt={application.candidateName}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-2xl font-bold text-white">
                                            {(application.candidateName || "UV").substring(0, 2).toUpperCase()}
                                        </span>
                                    )}
                                </div>
                                <div className="text-center">
                                    <h3 className="font-bold text-lg">{application.candidateName}</h3>
                                    <p className="text-xs text-muted-foreground">ID: {application.candidateID}</p>
                                </div>
                            </div>

                            {/* Job Title */}
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold flex items-center gap-2">
                                    <Briefcase className="h-4 w-4" />
                                    Vị trí ứng tuyển
                                </Label>
                                <p className="text-base font-medium">{application.jobTitle}</p>
                            </div>

                            {/* Candidate Career Info */}
                            {application.candidateProfile && (
                                <div className="space-y-3">
                                    <Label className="text-sm font-semibold flex items-center gap-2">
                                        <Briefcase className="h-4 w-4" />
                                        Thông tin nghề nghiệp
                                    </Label>

                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div>
                                            <span className="text-muted-foreground">Vị trí mong muốn</span>
                                            <p className="font-medium">
                                                {application.candidateProfile.desiredPosition || "Chưa cập nhật"}
                                            </p>
                                        </div>

                                        <div>
                                            <span className="text-muted-foreground">Kinh nghiệm</span>
                                            <p className="font-medium">
                                                {application.candidateProfile.yearsOfExperience
                                                    ? `${application.candidateProfile.yearsOfExperience} năm`
                                                    : "Chưa cập nhật"}
                                            </p>
                                        </div>

                                        <div>
                                            <span className="text-muted-foreground">Mức lương mong muốn</span>
                                            <p className="font-medium">
                                                {application.candidateProfile.desiredSalary
                                                    ? `${application.candidateProfile.desiredSalary.toLocaleString()} VNĐ`
                                                    : "Thỏa thuận"}
                                            </p>
                                        </div>

                                        <div>
                                            <span className="text-muted-foreground">Địa điểm</span>
                                            <p className="font-medium">
                                                {application.candidateProfile.desiredLocation || "Không rõ"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Skills */}
                            {application.candidateProfile?.skills?.length > 0 && (
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold">Kỹ năng</Label>
                                    <div className="flex flex-wrap gap-2">
                                        {application.candidateProfile.skills.map((skill, index) => (
                                            <Badge key={index} variant="secondary">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}


                            {/* Education */}
                            {application.candidateProfile?.educations?.length > 0 && (
                                <div className="space-y-3">
                                    <Label className="text-sm font-semibold">Học vấn</Label>

                                    {application.candidateProfile.educations.map((edu) => (
                                        <div
                                            key={edu.educationID}
                                            className="rounded-lg border p-3 text-sm space-y-1"
                                        >
                                            <p className="font-medium">{edu.institutionName}</p>
                                            <p className="text-muted-foreground">
                                                {edu.degree} - {edu.major}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {edu.startDate} → {edu.endDate}
                                            </p>
                                            {edu.description && <p>{edu.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Experience */}
                            {application.candidateProfile?.experiences?.length > 0 && (
                                <div className="space-y-3">
                                    <Label className="text-sm font-semibold">Kinh nghiệm làm việc</Label>

                                    {application.candidateProfile.experiences.map((exp) => (
                                        <div
                                            key={exp.experienceID}
                                            className="rounded-lg border p-3 text-sm space-y-1"
                                        >
                                            <p className="font-medium">{exp.position}</p>
                                            <p className="text-muted-foreground">{exp.companyName}</p>
                                            <p className="text-xs text-muted-foreground">
                                                {exp.startDate} → {exp.isCurrent ? "Hiện tại" : exp.endDate}
                                            </p>
                                            {exp.description && <p>{exp.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            )}



                            {/* Contact Info */}
                            <div className="space-y-3">
                                <Label className="text-sm font-semibold">Thông tin liên hệ</Label>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                        <span>{application.candidateEmail}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Phone className="h-4 w-4 text-muted-foreground" />
                                        <span>{application.candidatePhone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                        <span>Nộp hồ sơ: {formatDate(application.appliedAt)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Cover Letter */}
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold flex items-center gap-2">
                                    <FileText className="h-4 w-4" />
                                    Thư giới thiệu
                                </Label>
                                <div className="rounded-lg border bg-muted/30 p-4">
                                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                        {application.coverLetter || "Không có nội dung thư giới thiệu."}
                                    </p>
                                </div>
                            </div>

                            {/* CV Button */}
                            {application.cvFilePath && (
                                <Button
                                    variant="outline"
                                    className="w-full gap-2 bg-transparent"
                                    onClick={() => window.open(`https://localhost:3412${application.cvFilePath}`, "_blank")}
                                >
                                    <FileText className="h-4 w-4" />
                                    Xem CV (.PDF)
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                            )}

                            {application.interviewDate && (
                                <div className="space-y-3 pt-4 border-t border-gray-200">
                                    <div className="flex justify-between">
                                        <Label className="text-sm font-semibold flex items-center gap-2 text-green-600">
                                            <CheckCircle2 className="h-4 w-4" />
                                            Lịch phỏng vấn
                                        </Label>
                                        <Button onClick={(e) => {
                                            e.preventDefault()
                                            setOpenModalInterView(true)
                                        }}>Edit</Button>
                                    </div>

                                    <div className="space-y-1 text-sm text-gray-700">
                                        <p>
                                            <span className="font-medium">📅 Thời gian:</span>{" "}
                                            {new Date(application.interviewDate).toLocaleString("vi-VN")}
                                        </p>

                                        {application.interviewLocation && (
                                            <p>
                                                <span className="font-medium">📍 Địa điểm:</span>{" "}
                                                {application.interviewLocation}
                                            </p>
                                        )}

                                        {application.interviewMeetingLink && (
                                            <p>
                                                <span className="font-medium">🔗 Link họp:</span>{" "}
                                                <a
                                                    href={application.interviewMeetingLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 underline"
                                                >
                                                    Tham gia cuộc họp
                                                </a>
                                            </p>
                                        )}

                                        {application.interviewNotes && (
                                            <p>
                                                <span className="font-medium">📝 Ghi chú:</span>{" "}
                                                {application.interviewNotes}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}


                            {/* Status Update Section */}
                            <div className="space-y-4 pt-4 border-t">
                                <Label className="text-sm font-semibold flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4" />
                                    Cập nhật trạng thái
                                </Label>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label className="text-sm">Trạng thái hồ sơ</Label>
                                        <Select value={status} onValueChange={setStatus}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Submitted">Mới gửi</SelectItem>
                                                <SelectItem value="Reviewing">Đang xem xét</SelectItem>
                                                <SelectItem value="Shortlisted">Lọt vòng </SelectItem>
                                                <SelectItem value="Interviewed">Đã phỏng vấn</SelectItem>
                                                <SelectItem value="Accepted">Đã chấp nhận</SelectItem>
                                                <SelectItem value="Rejected">Từ chối</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-sm">Ghi chú nội bộ</Label>
                                        <Textarea
                                            className="min-h-[100px] resize-none"
                                            placeholder="Nhập ghi chú về ứng viên này..."
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <DialogFooter>
                            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
                                Đóng
                            </Button>
                            <Button onClick={handleSave} disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {isSubmitting ? "Đang lưu..." : "Lưu thay đổi"}
                            </Button>
                        </DialogFooter>
                    </>
                ) : (
                    <div className="py-12 text-center text-muted-foreground">
                        <FileText className="h-12 w-12 mx-auto mb-3 opacity-30" />
                        <p>Không tải được dữ liệu</p>
                    </div>
                )}
            </DialogContent>
            <ScheduleInterviewModal open={openModalInterView} onClose={() => setOpenModalInterView(false)} applicationId={application.applicationID} name={application.candidateName} state={2} />
        </Dialog>
    )
}
