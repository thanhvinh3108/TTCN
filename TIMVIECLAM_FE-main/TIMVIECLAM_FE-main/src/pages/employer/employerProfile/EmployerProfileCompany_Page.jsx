import { useEffect, useState, useRef } from "react"
import { employerStore } from "../../../store/employer/employProfileStore"
import {
    Building2,
    Mail,
    Phone,
    Globe,
    FileText,
    User,
    Calendar,
    Briefcase,
    MapPin,
    Hash,
    ExternalLink,
    CheckCircle2,
    Clock,
    XCircle,
    Pencil,
    Camera, Edit
} from "lucide-react"
import EmployerEditModalCompany from "./EmployerEditModalCompany"
import PdfUpdateModal from "./PdfUpdateModalCompany"
import { updateCandidateAvatarHooks } from "@/hooks/updateProfile/UpdateProfileHooks";
import { baseUrlServer } from "@/store/baseURl";
import UpdateProfileModal from "@/pages/updateProfile/UpdateProfileModal";
import ChangePasswordModal from "@/pages/updateProfile/ChangePasswordModal";
import { useNavigate } from "react-router-dom"

export default function EmployerProfileCompanyPage({ data }) {
    const navigate=useNavigate();
    const { user, setUser } = employerStore()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isPdfModel, setIsPdfModel] = useState(false);

    const fileInputRef = useRef(null);
    const [avatar, setAvatar] = useState(user.avatarUrl);
    const [updateProfileCandidateOpen, setUpdateProfileCandidateOpen] = useState(false)
    const [updatePassWordCandidateOpen, setUpdatePassWordCandidateOpen] = useState(false)

    const handleClickUpdateAvatar = (e) => {
        e.preventDefault();
        fileInputRef.current.click();
    }

    const handleFileAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Preview ảnh
        const previewUrl = URL.createObjectURL(file);
        setAvatar(previewUrl);

        // Gửi ảnh lên server
        const formData = new FormData();
        formData.append("avatar", file);

        await updateCandidateAvatarHooks(formData);
        navigate(0);
    };

    useEffect(() => {
        if (data) setUser(data)
    }, [data, setUser])

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-slate-200 rounded-full" />
                    <div className="h-4 w-32 bg-slate-200 rounded" />
                </div>
            </div>
        )
    }

    const employer = user.employerProfile

    const getStatusConfig = (status) => {
        switch (status) {
            case "Active":
                return {
                    color: "bg-emerald-100 text-emerald-700 border-emerald-200",
                    icon: CheckCircle2,
                }
            case "Pending":
                return {
                    color: "bg-amber-100 text-amber-700 border-amber-200",
                    icon: Clock,
                }
            case "Rejected":
                return {
                    color: "bg-red-100 text-red-700 border-red-200",
                    icon: XCircle,
                }
            default:
                return {
                    color: "bg-slate-100 text-slate-700 border-slate-200",
                    icon: Clock,
                }
        }
    }

    const accountStatus = getStatusConfig(user.status)
    const verificationStatus = getStatusConfig(employer?.verificationStatus)

    const formatDate = (dateString) => {
        if (!dateString) return "N/A"
        return new Date(dateString).toLocaleDateString("vi-VN", {
            year: "numeric",
            month: "long",
            day: "numeric",
        })
    }

    return (
        <div className="min-h-screen bg-slate-50 py-8 px-4">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header Card */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200">
                    <div className="h-32 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600" />
                    <div className="px-6 pb-6">
                        <div className="flex flex-col sm:flex-row sm:items-end -mt-12 gap-4">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                    {user.avatarUrl ? (
                                        <img src={baseUrlServer + avatar} alt={user.fullName} className="w-full h-full object-cover" />
                                    ) : <User className="w-12 h-12 text-gray-400" />}
                                </div>
                                <button onClick={handleClickUpdateAvatar} className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex-1 sm:pb-1">
                                <h2 className="mb-5 text-2xl font-bold text-black capitalize">{user.fullName}</h2>
                                <div className="flex flex-wrap items-center gap-2 mt-2">
                                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                        <Briefcase className="w-3.5 h-3.5" />
                                        {user.role}
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${accountStatus.color}`}
                                    >
                                        <accountStatus.icon className="w-3.5 h-3.5" />
                                        {user.status}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setUpdateProfileCandidateOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-start sm:self-auto">
                                <Edit className="w-4 h-4" /> Chỉnh sửa
                            </button>
                            <button onClick={() => setUpdatePassWordCandidateOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors self-start sm:self-auto">
                                <Edit className="w-4 h-4" /> Đổi Mật Khẩu
                            </button>

                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Personal Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-blue-600" />
                                Thông tin cá nhân
                            </h2>
                            <div className="divide-y divide-slate-100">
                                <InfoItem icon={Mail} label="Email" value={user.email} />
                                <InfoItem icon={Phone} label="Số điện thoai" value={user.phone} />
                                <InfoItem icon={Calendar} label="Ngày tạo tài khoản" value={formatDate(user.createdAt)} />
                            </div>
                        </div>

                        {/* Stats */}
                        {employer && (
                            <div onClick={(e)=>{
                                e.preventDefault()
                                navigate("/employer")}} className="cursor-pointer bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-blue-600" />
                                    Thống kê tuyển dụng
                                </h2>
                                <div className="grid grid-cols-2 gap-3">
                                    <StatCard
                                        label="Tổng tin đăng"
                                        value={employer.totalJobPostings || 0}
                                        color="bg-blue-50 text-blue-700"
                                    />
                                    <StatCard
                                        label="Đang hoạt động"
                                        value={employer.activeJobPostings || 0}
                                        color="bg-emerald-50 text-emerald-700"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column - Company Info */}
                    {employer && (
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                                        <Building2 className="w-5 h-5 text-blue-600" />
                                        Thông tin công ty
                                    </h2>
                                    <span
                                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${verificationStatus.color}`}
                                    >
                                        <verificationStatus.icon className="w-3.5 h-3.5" />
                                        {employer.verificationStatus === "Pending"
                                            ? "Chờ xác minh"
                                            : employer.verificationStatus === "Verified"
                                                ? "Đã xác minh"
                                                : employer.verificationStatus}
                                    </span>
                                    {employer.verifiedAt && (<span>{`ngay xac minh: ${employer.verifiedAt}`}</span>)}
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        variant="outline"
                                        size="sm"
                                        className="flex items-center gap-2"
                                    >
                                        <Pencil className="w-4 h-4" />
                                        Sửa
                                    </button>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-x-6 divide-y sm:divide-y-0 divide-slate-100">
                                    <div className="divide-y divide-slate-100">
                                        <InfoItem icon={Building2} label="Tên công ty" value={employer.companyName} />
                                        <InfoItem
                                            icon={Globe}
                                            label="Website"
                                            value={employer.companyWebsite}
                                            href={employer.companyWebsite}
                                            isExternal
                                        />
                                        <InfoItem icon={Hash} label="Mã số thuế" value={employer.taxCode} />
                                        <InfoItem icon={MapPin} label="Địa chỉ  " value={employer.companyAddress} />
                                    </div>
                                    <div className="divide-y divide-slate-100">
                                        <InfoItem icon={User} label="Người liên hệ" value={employer.contactPerson} />
                                        <InfoItem icon={Mail} label="Email liên hệ" value={employer.contactEmail} />
                                        <InfoItem icon={Phone} label="SDT liên hệ" value={employer.contactPhone} />
                                        {employer.businessLicenseFile && (
                                            <div className="flex gap-x-2"><InfoItem
                                                icon={FileText}
                                                label="Giấy phép kinh doanh"
                                                value="Xem tài liệu"
                                                href={baseUrlServer + employer.businessLicenseFile}
                                                isExternal
                                            />

                                                <button
                                                    onClick={() => setIsPdfModel(true)}
                                                    variant="outline"
                                                    size="xs"
                                                    className="flex items-center"
                                                >
                                                    <Pencil className="w-4 h-4 text-blue-500" />
                                                </button></div>
                                        )}


                                    </div>
                                </div>

                                {employer.companyDescription && (
                                    <div className="mt-6 pt-6 border-t border-slate-100">
                                        <h3 className="text-sm font-medium text-slate-500 mb-2">Mo ta cong ty</h3>
                                        <p className="text-slate-700 leading-relaxed">{employer.companyDescription}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <EmployerEditModalCompany
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                data={employer}
            />

            <PdfUpdateModal
                open={isPdfModel}
                onClose={() => setIsPdfModel(false)}
            />

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileAvatarChange}
            />

            <UpdateProfileModal
                open={updateProfileCandidateOpen}
                onClose={() => setUpdateProfileCandidateOpen(false)}
            ></UpdateProfileModal>

            <ChangePasswordModal
                open={updatePassWordCandidateOpen}
                onClose={() => setUpdatePassWordCandidateOpen(false)}
            ></ChangePasswordModal>
        </div>
    )
}


const InfoItem = ({ icon: Icon, label, value, href, isExternal }) => (
    <div className="flex items-start gap-3 py-3">
        <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
            <Icon className="w-5 h-5 text-slate-600" />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-sm text-slate-500">{label}</p>
            {href ? (
                <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 truncate"
                >
                    {value}
                    {isExternal && <ExternalLink className="w-3 h-3 flex-shrink-0" />}
                </a>
            ) : (
                <p className="font-medium text-slate-900 truncate">{value || "Chưa cập nhật"}</p>
            )}
        </div>
    </div>
)



const StatCard = ({ label, value, color }) => (
    <div className={`${color} rounded-xl p-4 text-center`}>
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm opacity-80 mt-1">{label}</p>
    </div>
)