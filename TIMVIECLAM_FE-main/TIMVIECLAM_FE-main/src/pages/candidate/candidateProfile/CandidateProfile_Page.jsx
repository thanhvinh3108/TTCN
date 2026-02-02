import { useState, useRef } from "react";
import { candidateProfileStore } from "../../../store/candidate/candidateProfileStore";
import {
    User, Mail, Phone, Calendar, MapPin, Briefcase, DollarSign,
    Clock, FileText, GraduationCap, Building, Edit, Camera, SquarePen
} from "lucide-react";
import UpdateListSkillModal from "./candidateProfileSkill/CandidateUpdateListSkillModal";
import CandidateUpdateTimeSkills from "../candidateProfile/candidateProfileSkill/CandidateUpdateTimeSkills"
import EducationUpdateModal from "../candidateProfile/candidateProfileEducation/EducationUpdateModal"
import { School, BookOpen, Calendar as CalendarIcon, Edit as EditIcon, PlusCircle, Trash2 } from "lucide-react";
import { deleteEducationHooks } from "../../../hooks/candidate/candidateProfile/candidateEducation/deleteEducationHooks"
import { deleteCandidateExperienceHooks } from "../../../hooks/candidate/candidateProfile/candidateExperience/deleteCandidateExperienceHooks"
import ExperiencesUpdateModal from "./candidateProfileExperience/ExperienceUpdateModal"
import { updateCandidateAvatarHooks } from "@/hooks/updateProfile/UpdateProfileHooks";
import { baseUrlServer } from "@/store/baseURl";
import UpdateProfileModal from "@/pages/updateProfile/UpdateProfileModal";
import ChangePasswordModal from "@/pages/updateProfile/ChangePasswordModal";
export default function CandidateProfilePage() {
    const [activeTab, setActiveTab] = useState("info");
    const userData = candidateProfileStore(state => state.user);
    const { candidateProfile } = userData;
    
    const [isOpenListSkill, setIsOpenListSkill] = useState(false);
    const listSkill = userData?.candidateProfile?.skills || [];
    const [isOpenModalProfile, setIsOpenModalProfile] = useState(false);
    const [typeEducation, setTypeEducation] = useState(0);
    const [typeExperience, setTypeExperience] = useState(0);
    const [isOpenEducation, setIsOpenEducation] = useState(false);
    const [selectedToDelete, setSelectedToDelete] = useState(null);
    const [selectDataUpdate, setSelectDataUpdate] = useState({});
    const [isOpenExperiences, setIsOpenExperiences] = useState(false);
    const [experiencesUpdate, setExperiencesUpdate] = useState({});
    const [experiencesDelete, setExperiencesDelete] = useState(null);
    const fileInputRef = useRef(null);
    const [preview, setPreview] = useState(null);
    const [updateProfileCandidateOpen, setUpdateProfileCandidateOpen] = useState(false)
    const [updatePassWordCandidateOpen, setUpdatePassWordCandidateOpen] = useState(false)
    const handleCreateEducation = (e) => {
        e.preventDefault();
        setTypeEducation(2);
        setIsOpenEducation(true)
    }
    const handleCreateExperience = (e) => {
        e.preventDefault();
        setTypeExperience(2);
        setIsOpenExperiences(true)
    }
    const handleEditEducation = (e) => {
        e.preventDefault();
        setTypeEducation(1);
        setIsOpenEducation(true);
    }
    const handleEditExperience = (e) => {
        e.preventDefault();
        setTypeExperience(1);
        setIsOpenExperiences(true)
    }
    const handleDeleteEducation = async (e) => {
        e.preventDefault();
        try {
            await deleteEducationHooks(selectedToDelete.id);
            setSelectedToDelete(null);
        } catch (error) {
            console.error("Failed to delete education:", error);
            // Optionally, show error message to user
        }
    }
    
    const handleDeleteExperience = async (e) => {
        e.preventDefault();
        try {
            await deleteCandidateExperienceHooks(experiencesDelete.id);
            setExperiencesDelete(null);
        } catch (error) {
            console.error("Failed to delete experience:", error);
            // Optionally, show error message to user
        }
    }
    const handleClickUpdateAvatar = (e) => {
        e.preventDefault();
        fileInputRef.current.click();
    }
    
    const handleFileAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        // Preview ảnh
        const previewUrl = URL.createObjectURL(file);
        setPreview(previewUrl);
        // Gửi ảnh lên server
        const formData = new FormData();
        formData.append("avatar", file);
        try {
            await updateCandidateAvatarHooks(formData);
            setPreview(null); // Reset preview to use updated server URL
            URL.revokeObjectURL(previewUrl); // Clean up
        } catch (error) {
            console.error("Failed to update avatar:", error);
            setPreview(null);
            URL.revokeObjectURL(previewUrl);
        }
    };

    const formatDate = (d) => {
        if (!d) return "Chưa cập nhật";
        const date = new Date(d);
        return isNaN(date.getTime()) ? "Chưa cập nhật" : date.toLocaleDateString("vi-VN");
    };
    const formatGender = g => ({ male: "Nam", female: "Nữ", other: "Khác" }[g] || "Chưa cập nhật");
    const getStatusStyle = s => s === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";
    
    const formatJobType = (jobType) => {
        const jobTypeMap = {
            "Full-time": "Toàn thời gian",
            "Part-time": "Bán thời gian",
            "Remote": "Làm việc từ xa",
            "Freelance": "Tự do"
        };
        return jobTypeMap[jobType] || jobType || "Chưa cập nhật";
    };
   
    if (!userData || !userData.candidateProfile) {
        return <div>Loading...</div>;
    }
    const avatarSrc = preview ? preview : (baseUrlServer + userData.avatarUrl);
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
                    <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-400" />
                    <div className="px-6 pb-6">
                        <div className="flex flex-col sm:flex-row sm:items-end -mt-12 gap-4">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                                    {userData.avatarUrl ? (
                                        <img src={avatarSrc} alt={userData.fullName} className="w-full h-full object-cover" />
                                    ) : <User className="w-12 h-12 text-gray-400" />}
                                </div>
                                <button onClick={handleClickUpdateAvatar} className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex-1 sm:pb-2">
                                <h2 className="text-2xl font-bold text-black/90 mb-4">{userData.fullName}</h2>
                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                    <span className="text-gray-600 bg-amber-300 outline-4 outline-amber-300 rounded-xs mr-2">{userData.role}</span>
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(userData.status)}`}>
                                        {userData.status}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setUpdatePassWordCandidateOpen(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors self-start sm:self-auto">
                                <Edit className="w-4 h-4" /> Đổi Mật Khẩu
                            </button>
                            <button onClick={() => setIsOpenModalProfile(true)}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-start sm:self-auto">
                                <Edit className="w-4 h-4" /> Chỉnh sửa
                            </button>
                        </div>
                    </div>
                </div>
                {/* Tabs */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="border-b border-gray-200">
                        <nav className="flex overflow-x-auto">
                            {["info", "career", "education", "experience"].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"
                                        }`}
                                >
                                    {tab === "info" ? "Thông tin cá nhân" : tab === "career" ? "Thông tin nghề nghiệp" : tab === "education" ? "Học vấn " : "Kinh Nghiệm"}
                                </button>
                            ))}
                        </nav>
                    </div>
                    <div className="p-6">
                        {activeTab === "info" && (
                            <div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InfoItem icon={<Mail className="w-5 h-5" />} label="Email" value={userData.email} />
                                    <InfoItem icon={<Phone className="w-5 h-5" />} label="Số điện thoại" value={userData.phone} />
                                    <InfoItem icon={<Calendar className="w-5 h-5" />} label="Ngày sinh" value={formatDate(userData.dateOfBirth)} />
                                    <InfoItem icon={<User className="w-5 h-5" />} label="Giới tính" value={formatGender(userData.gender)} />
                                    <InfoItem icon={<MapPin className="w-5 h-5" />} label="Địa chỉ" value={userData.address} className="md:col-span-2" />
                                    <InfoItem icon={<Clock className="w-5 h-5" />} label="Ngày tạo tài khoản" value={formatDate(userData.createdAt)} />
                                    <InfoItem icon={<Clock className="w-5 h-5" />} label="Cập nhật lần cuối" value={formatDate(userData.updatedAt)} />
                                </div>
                                <div className="flex justify-end mt-1">
                                    <button onClick={() => setUpdateProfileCandidateOpen(true)}
                                        className="flex items-center gap-2 p-1 px-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-start sm:self-auto">
                                        <Edit className="w-4 h-4" /> edit
                                    </button>
                                </div>
                            </div>
                        )}
                        {activeTab === "career" && candidateProfile && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InfoItem 
                                        icon={<Briefcase className="w-5 h-5" />} 
                                        label="Vị trí mong muốn" 
                                        value={candidateProfile.desiredPosition} 
                                    />
                                    <InfoItem 
                                        icon={<DollarSign className="w-5 h-5" />} 
                                        label="Mức lương mong muốn" 
                                        value={candidateProfile.desiredSalary ? `${Number(candidateProfile.desiredSalary).toLocaleString("vi-VN")} VNĐ` : null} 
                                    />
                                    <InfoItem 
                                        icon={<Clock className="w-5 h-5" />} 
                                        label="Số năm kinh nghiệm" 
                                        value={candidateProfile.yearsOfExperience !== null && candidateProfile.yearsOfExperience !== undefined ? `${candidateProfile.yearsOfExperience} năm` : null} 
                                    />
                                    <InfoItem 
                                        icon={<Building className="w-5 h-5" />} 
                                        label="Hình thức làm việc" 
                                        value={formatJobType(candidateProfile.jobType)} 
                                    />
                                    <InfoItem 
                                        icon={<MapPin className="w-5 h-5" />} 
                                        label="Địa điểm mong muốn" 
                                        value={candidateProfile.desiredLocation} 
                                    />
                                    <InfoItem 
                                        icon={<FileText className="w-5 h-5" />} 
                                        label="CV" 
                                        value={candidateProfile.cvFileName} 
                                        isFile={!!candidateProfile.cvFilePath} 
                                        filePath={candidateProfile.cvFilePath} 
                                    />
                                    {candidateProfile.cvUploadedAt && (
                                        <InfoItem 
                                            icon={<Calendar className="w-5 h-5" />} 
                                            label="Ngày tải CV" 
                                            value={formatDate(candidateProfile.cvUploadedAt)} 
                                        />
                                    )}
                                </div>
                                <div>
                                    <div className="flex items-center gap-x-2">
                                        <h3 className="text-sm font-medium text-gray-500">Kỹ năng</h3>
                                        <button onClick={() => setIsOpenListSkill(true)} className="text-blue-500 cursor-pointer">
                                            <SquarePen className="w-4 h-4" />
                                        </button>
                                    </div>
                                    {candidateProfile.skills && candidateProfile.skills.length > 0 ? (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {candidateProfile.skills.map((s, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                                                >
                                                    {s.trim()}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-400 italic mt-2">Chưa cập nhật kỹ năng</p>
                                    )}
                                </div>
                                
                                {/* Button chỉnh sửa */}
                                <div className="flex justify-end pt-4 border-t">
                                    <button 
                                        onClick={() => setIsOpenModalProfile(true)}
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <Edit className="w-4 h-4" /> Chỉnh sửa thông tin nghề nghiệp
                                    </button>
                                </div>
                            </div>
                        )}
                        {activeTab === "education" && candidateProfile && (
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                                                <GraduationCap className="w-6 h-6 text-white" />
                                            </div>
                                            Học vấn
                                        </h3>
                                        <button
                                            onClick={handleCreateEducation}
                                            aria-label="Thêm học vấn"
                                            title="Thêm học vấn"
                                            className="gap-x-2 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-md hover:shadow-lg font-medium"
                                        >
                                            <PlusCircle className="w-5 h-5" /> Thêm học vấn
                                        </button>
                                    </div>
                                    {candidateProfile.educations?.length ? (
                                        <div className="relative space-y-6">
                                            {/* Timeline line */}
                                            <div className="absolute left-[17px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-emerald-500"></div>
                                            {candidateProfile.educations.map((edu, i) => (
                                                <div key={edu.educationID ?? i} className="relative pl-12">
                                                    {/* Timeline dot */}
                                                    <div className="absolute left-0 top-6 w-[34px] h-[34px] rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg flex items-center justify-center">
                                                        <div className="w-3 h-3 bg-white rounded-full"></div>
                                                    </div>
                                                    {/* Card */}
                                                    <div className="group relative p-6 bg-white shadow-md border border-gray-200 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                                        {/* Action buttons */}
                                                        <div className="absolute right-4 top-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                            <button
                                                                onClick={() =>
                                                                    setSelectedToDelete({
                                                                        id: edu.educationID ?? i,
                                                                        name: edu.institutionName,
                                                                        index: i,
                                                                    })
                                                                }
                                                                aria-label={`Xóa học vấn ${edu.institutionName}`}
                                                                title="Xóa"
                                                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors duration-200"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={(e) => {
                                                                    setSelectDataUpdate(edu)
                                                                    handleEditEducation(e)
                                                                }}
                                                                aria-label={`Chỉnh sửa học vấn ${edu.institutionName}`}
                                                                title="Chỉnh sửa"
                                                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-colors duration-200"
                                                            >
                                                                <Edit size={16} />
                                                            </button>
                                                        </div>
                                                        <div className="pr-24">
                                                            {/* Institution name */}
                                                            <div className="flex items-center gap-3 mb-3">
                                                                <div className="p-2 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg">
                                                                    <School className="text-emerald-600" size={20} />
                                                                </div>
                                                                <h4 className="text-xl font-bold text-gray-900">{edu.institutionName}</h4>
                                                            </div>
                                                            {/* Degree badge */}
                                                            {edu.degree && (
                                                                <span className="inline-block px-4 py-1.5 mb-3 text-sm font-semibold text-emerald-700 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-full">
                                                                    {edu.degree}
                                                                </span>
                                                            )}
                                                            {/* Major */}
                                                            {edu.major && (
                                                                <div className="flex items-center gap-2 mb-2">
                                                                    <BookOpen className="text-teal-500" size={18} />
                                                                    <p className="text-base text-gray-700">
                                                                        <span className="font-medium text-gray-500">Chuyên ngành:</span>{" "}
                                                                        <span className="font-semibold">{edu.major}</span>
                                                                    </p>
                                                                </div>
                                                            )}
                                                            {/* Date range */}
                                                            <div className="flex items-center gap-2 mb-3">
                                                                <Calendar className="text-gray-400" size={16} />
                                                                <p className="text-sm text-gray-600">
                                                                    {edu.startDate ? new Date(edu.startDate).toLocaleDateString("vi-VN") : ""}
                                                                    {" → "}
                                                                    {edu.endDate ? new Date(edu.endDate).toLocaleDateString("vi-VN") : "Hiện tại"}
                                                                </p>
                                                            </div>
                                                            {/* Description */}
                                                            {edu.description && (
                                                                <div className="mt-4 pt-4 border-t border-gray-100">
                                                                    <p className="text-sm text-gray-600 leading-relaxed italic">{edu.description}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 mb-4">
                                                <GraduationCap className="w-8 h-8 text-emerald-600" />
                                            </div>
                                            <h4 className="text-lg font-semibold text-gray-700 mb-2">Chưa có thông tin học vấn</h4>
                                            <p className="text-sm text-gray-500 mb-4">Thêm học vấn để hoàn thiện hồ sơ của bạn</p>
                                            <button
                                                onClick={handleCreateEducation}
                                                className="inline-flex items-center gap-2 px-6 py-2.5 text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                            >
                                                <PlusCircle className="w-5 h-5" /> Thêm học vấn đầu tiên
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        {activeTab === "experience" && candidateProfile && (
                            <div className="space-y-8">
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                                                <Building className="w-6 h-6 text-white" />
                                            </div>
                                            Kinh nghiệm làm việc
                                        </h3>
                                        <button
                                            onClick={handleCreateExperience}
                                            aria-label="Thêm kinh nghiệm làm việc"
                                            title="Thêm kinh nghiệm"
                                            className="gap-x-2 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg font-medium"
                                        >
                                            <PlusCircle className="w-5 h-5" /> Thêm kinh nghiệm
                                        </button>
                                    </div>
                                    {candidateProfile.experiences?.length ? (
                                        <div className="relative space-y-6">
                                            {/* Timeline line */}
                                            <div className="absolute left-[17px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-blue-500"></div>
                                            {candidateProfile.experiences.map((exp, i) => (
                                                <div key={exp.experienceID ?? i} className="relative pl-12">
                                                    {/* Timeline dot */}
                                                    <div className="absolute left-0 top-6 w-[34px] h-[34px] rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg flex items-center justify-center">
                                                        <div className="w-3 h-3 bg-white rounded-full"></div>
                                                    </div>
                                                    {/* Card */}
                                                    <div className="group relative p-6 bg-white shadow-md border border-gray-200 rounded-2xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                                        {/* Action buttons */}
                                                        <div className="absolute right-4 top-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                            <button
                                                                onClick={() =>
                                                                    setExperiencesDelete({
                                                                        id: exp.experienceID ?? i,
                                                                        name: exp.companyName,
                                                                        index: i,
                                                                    })
                                                                }
                                                                aria-label={`Xóa kinh nghiệm tại ${exp.companyName}`}
                                                                title="Xóa"
                                                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors duration-200"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                            <button
                                                                onClick={(e) => {
                                                                    setExperiencesUpdate(exp)
                                                                    handleEditExperience(e)
                                                                }}
                                                                aria-label={`Chỉnh sửa kinh nghiệm tại ${exp.companyName}`}
                                                                title="Chỉnh sửa"
                                                                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 transition-colors duration-200"
                                                            >
                                                                <Edit size={16} />
                                                            </button>
                                                        </div>
                                                        <div className="pr-24">
                                                            {/* Company name */}
                                                            <div className="flex items-center gap-3 mb-3">
                                                                <div className="p-2 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg">
                                                                    <Briefcase className="text-blue-600" size={20} />
                                                                </div>
                                                                <h4 className="text-xl font-bold text-gray-900">{exp.companyName}</h4>
                                                            </div>
                                                            {/* Position */}
                                                            {exp.position && <p className="text-lg font-semibold text-gray-700 mb-2">{exp.position}</p>}
                                                            {/* Date range and current status */}
                                                            <div className="flex items-center gap-3 mb-3 flex-wrap">
                                                                <div className="flex items-center gap-2">
                                                                    <Calendar className="text-gray-400" size={16} />
                                                                    <p className="text-sm text-gray-600">
                                                                        {exp.startDate ? new Date(exp.startDate).toLocaleDateString("vi-VN") : ""}
                                                                        {" → "}
                                                                        {exp.isCurrent
                                                                            ? "Hiện tại"
                                                                            : exp.endDate
                                                                                ? new Date(exp.endDate).toLocaleDateString("vi-VN")
                                                                                : "Không xác định"}
                                                                    </p>
                                                                </div>
                                                                {exp.isCurrent && (
                                                                    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-green-700 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full">
                                                                        Đang làm việc
                                                                    </span>
                                                                )}
                                                            </div>
                                                            {/* Description */}
                                                            {exp.description && (
                                                                <div className="mt-4 pt-4 border-t border-gray-100">
                                                                    <p className="text-sm text-gray-600 leading-relaxed">{exp.description}</p>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-16 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 mb-4">
                                                <Briefcase className="w-8 h-8 text-blue-600" />
                                            </div>
                                            <h4 className="text-lg font-semibold text-gray-700 mb-2">Chưa có thông tin kinh nghiệm làm việc</h4>
                                            <p className="text-sm text-gray-500 mb-4">Thêm kinh nghiệm để tăng cơ hội được nhà tuyển dụng chú ý!</p>
                                            <button
                                                onClick={handleCreateExperience}
                                                className="inline-flex items-center gap-2 px-6 py-2.5 text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                                            >
                                                <PlusCircle className="w-5 h-5" /> Thêm kinh nghiệm đầu tiên
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <UpdateListSkillModal
                isOpen={isOpenListSkill}
                onClose={() => setIsOpenListSkill(false)}
                initialList={listSkill}
            />
            <CandidateUpdateTimeSkills
                isOpen={isOpenModalProfile}
                onClose={() => setIsOpenModalProfile(false)}
            />
           
            <EducationUpdateModal
                existingData={selectDataUpdate}
                isOpen={isOpenEducation}
                onClose={() => setIsOpenEducation(false)}
                type={typeEducation}
            />
            <ExperiencesUpdateModal
                existingData={experiencesUpdate}
                isOpen={isOpenExperiences}
                onClose={() => setIsOpenExperiences(false)}
                type={typeExperience}
            />
            {selectedToDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="confirm-delete-title"
                >
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setSelectedToDelete(null)}
                    />
                    {/* Modal box */}
                    <div className="relative z-10 w-full max-w-md mx-4 bg-white rounded-lg shadow-lg border border-gray-200">
                        <div className="p-5">
                            <h3 id="confirm-delete-title" className="text-lg font-semibold text-gray-900">
                                Xác nhận xóa
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Bạn có chắc muốn xóa học vấn{" "}
                                <span className="font-medium text-gray-800">"{selectedToDelete.name}"</span> không?
                                Hành động này không thể hoàn tác.
                            </p>
                            <div className="mt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSelectedToDelete(null)}
                                    className="px-4 py-2 rounded-md bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDeleteEducation}
                                    className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {experiencesDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="confirm-delete-title"
                >
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setExperiencesDelete(null)}
                    />
                    {/* Modal box */}
                    <div className="relative z-10 w-full max-w-md mx-4 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
                        <div className="p-6">
                            {/* Icon cảnh báo (tùy chọn, thêm để đẹp hơn) */}
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                                <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h3 id="confirm-delete-title" className="text-xl font-semibold text-gray-900 text-center">
                                Xác nhận xóa kinh nghiệm làm việc
                            </h3>
                            <p className="mt-4 text-sm text-gray-600 text-center leading-relaxed">
                                Bạn có chắc chắn muốn xóa kinh nghiệm tại công ty{" "}
                                <span className="font-semibold text-gray-800">"{experiencesDelete.name}"</span> không?
                                <br />
                                <span className="text-red-600 font-medium">Hành động này không thể hoàn tác.</span>
                            </p>
                            <div className="mt-8 flex justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => setExperiencesDelete(null)}
                                    className="px-6 py-2.5 rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition"
                                >
                                    Hủy bỏ
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDeleteExperience}
                                    className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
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
    );
}
const InfoItem = ({ icon, label, value, isFile, filePath, className = "" }) => (
    <div className={`flex items-start gap-3 ${className}`}>
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">{icon}</div>
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            {isFile && filePath ? (
                <a href={baseUrlServer + filePath} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">{value}</a>
            ) : <p className="text-gray-900 font-medium">{value || "Chưa cập nhật"}</p>}
        </div>
    </div>
);