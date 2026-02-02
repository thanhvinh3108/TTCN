import { useState, useEffect, useRef } from "react"
import { X, Plus, Trash2, Briefcase, DollarSign, Clock, Wrench, MapPin, Building, FileText, Upload } from "lucide-react"
import { candidateInfoJobHooks } from "../../../../hooks/candidate/candidateProfile/candidateSkill/candidateUpdateInforJobHooks"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"

const JOB_TYPES = [
    { value: "Full-time", label: "Toàn thời gian (Full-time)" },
    { value: "Part-time", label: "Bán thời gian (Part-time)" },
    { value: "Remote", label: "Làm việc từ xa (Remote)" },
    { value: "Freelance", label: "Tự do (Freelance)" },
]

export default function CandidateUpdateTimeSkills({ isOpen, onClose }) {
    const predata = candidateProfileStore((state) => state.user.candidateProfile)
    const [formData, setFormData] = useState({
        desiredPosition: "",
        desiredSalary: "",
        yearsOfExperience: "",
        jobType: "",
        desiredLocation: "",
        skills: [],
        cvFile: null,
        cvFileName: "",
    })
    const [newSkill, setNewSkill] = useState("")
    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState("")
    const fileInputRef = useRef(null)

    useEffect(() => {
        if (isOpen && predata) {
            setFormData({
                desiredPosition: predata.desiredPosition || "",
                desiredSalary: predata.desiredSalary || "",
                yearsOfExperience: predata.yearsOfExperience || "",
                jobType: predata.jobType || "",
                desiredLocation: predata.desiredLocation || "",
                skills: predata.skills || [],
                cvFile: null,
                cvFileName: predata.cvFileName || "",
            })
            setErrors({})
            setNewSkill("")
        }
    }, [isOpen, predata])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: "" }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            // Validate file type
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
            if (!allowedTypes.includes(file.type)) {
                setErrors(prev => ({ ...prev, cvFile: "Chỉ chấp nhận file PDF, DOC, DOCX" }))
                return
            }
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                setErrors(prev => ({ ...prev, cvFile: "File không được vượt quá 5MB" }))
                return
            }
            setFormData(prev => ({ 
                ...prev, 
                cvFile: file, 
                cvFileName: file.name 
            }))
            setErrors(prev => ({ ...prev, cvFile: "" }))
        }
    }

    const handleRemoveFile = () => {
        setFormData(prev => ({ ...prev, cvFile: null, cvFileName: "" }))
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
    }

    const handleAddSkill = () => {
        const skill = newSkill.trim()
        if (!skill) return
        if (formData.skills.includes(skill)) {
            alert("Kỹ năng đã tồn tại!")
            return
        }
        setFormData(prev => ({ ...prev, skills: [...prev.skills, skill] }))
        setNewSkill("")
    }

    const handleRemoveSkill = (skill) => {
        setFormData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }))
    }

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            e.preventDefault()
            handleAddSkill()
        }
    }

    const handleSubmit = async () => {
        const newErrors = {}

        if (!formData.desiredPosition.trim())
            newErrors.desiredPosition = "Vui lòng nhập vị trí mong muốn"

        if (!formData.desiredSalary)
            newErrors.desiredSalary = "Vui lòng nhập mức lương mong muốn"
        else if (+formData.desiredSalary < 0 || +formData.desiredSalary > 999_999_999)
            newErrors.desiredSalary = "Mức lương phải từ 0 đến 999,999,999"

        if (formData.yearsOfExperience === "")
            newErrors.yearsOfExperience = "Vui lòng nhập số năm kinh nghiệm"
        else if (+formData.yearsOfExperience < 0 || +formData.yearsOfExperience > 50)
            newErrors.yearsOfExperience = "Số năm kinh nghiệm phải từ 0 đến 50"

        if (!formData.jobType)
            newErrors.jobType = "Vui lòng chọn hình thức làm việc"

        if (!formData.desiredLocation.trim())
            newErrors.desiredLocation = "Vui lòng nhập địa điểm mong muốn"

        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        setIsLoading(true)
        setSuccessMessage("")
        try {
            const result = await candidateInfoJobHooks(formData)
            setSuccessMessage(result.message || "Cập nhật thành công!")
            
            // Đợi 1.5 giây rồi đóng modal
            setTimeout(() => {
                onClose()
            }, 1500)
        } catch (error) {
            console.error("Error updating profile:", error)
            const errorMessage = error.response?.data?.message || error.message || "Có lỗi xảy ra khi cập nhật"
            setErrors({ submit: errorMessage })
        } finally {
            setIsLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 flex justify-between items-center rounded-t-2xl">
                    <h2 className="text-2xl font-bold">Cập Nhật Thông Tin Nghề Nghiệp</h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Success Message */}
                    {successMessage && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {successMessage}
                        </div>
                    )}

                    {/* Error Message */}
                    {errors.submit && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                            {errors.submit}
                        </div>
                    )}

                    <InputField
                        label="Vị trí mong muốn"
                        icon={Briefcase}
                        name="desiredPosition"
                        placeholder="VD: Frontend Developer"
                        value={formData.desiredPosition}
                        onChange={handleChange}
                        error={errors.desiredPosition}
                    />

                    <InputField
                        label="Mức lương mong muốn (VNĐ)"
                        icon={DollarSign}
                        name="desiredSalary"
                        type="number"
                        placeholder="VD: 15000000"
                        min="0"
                        max="999999999"
                        step="100000"
                        value={formData.desiredSalary}
                        onChange={handleChange}
                        error={errors.desiredSalary}
                    />

                    <InputField
                        label="Số năm kinh nghiệm"
                        icon={Clock}
                        name="yearsOfExperience"
                        type="number"
                        placeholder="VD: 3"
                        min="0"
                        max="50"
                        step="1"
                        value={formData.yearsOfExperience}
                        onChange={handleChange}
                        error={errors.yearsOfExperience}
                    />

                    {/* Job Type Select */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                            <Building className="w-4 h-4 text-blue-600" />
                            Hình thức làm việc
                        </label>
                        <select
                            name="jobType"
                            value={formData.jobType}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.jobType
                                ? "border-red-500 focus:ring-red-500"
                                : "border-gray-300 focus:ring-blue-500"
                                }`}
                        >
                            <option value="">-- Chọn hình thức --</option>
                            {JOB_TYPES.map(type => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                        {errors.jobType && (
                            <p className="text-red-500 text-sm flex items-center gap-1">
                                <span className="text-lg">⚠</span>
                                {errors.jobType}
                            </p>
                        )}
                    </div>

                    <InputField
                        label="Địa điểm mong muốn"
                        icon={MapPin}
                        name="desiredLocation"
                        placeholder="VD: Hà Nội, TP. Hồ Chí Minh"
                        value={formData.desiredLocation}
                        onChange={handleChange}
                        error={errors.desiredLocation}
                    />

                    {/* Skills Section */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                            <Wrench className="w-4 h-4 text-blue-600" />
                            Kỹ năng
                        </label>

                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Nhập kỹ năng..."
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            />
                            <button
                                type="button"
                                onClick={handleAddSkill}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 font-medium"
                            >
                                <Plus className="w-4 h-4" />
                                Thêm
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2 min-h-[60px] p-3 bg-gray-50 rounded-lg border border-gray-200">
                            {formData.skills.length > 0 ? (
                                formData.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                                    >
                                        {skill}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveSkill(skill)}
                                            className="p-0.5 hover:bg-blue-200 rounded-full transition-colors"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </span>
                                ))
                            ) : (
                                <p className="text-gray-400 text-sm italic w-full text-center py-2">
                                    Chưa có kỹ năng nào được thêm
                                </p>
                            )}
                        </div>
                    </div>

                    {/* CV Upload Section */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                            <FileText className="w-4 h-4 text-blue-600" />
                            CV / Hồ sơ xin việc
                        </label>

                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors">
                            {formData.cvFileName ? (
                                <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <FileText className="w-8 h-8 text-blue-600" />
                                        <div>
                                            <p className="font-medium text-gray-700">{formData.cvFileName}</p>
                                            <p className="text-sm text-gray-500">
                                                {formData.cvFile ? "File mới được chọn" : "File đã tải lên trước đó"}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleRemoveFile}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ) : (
                                <div
                                    className="flex flex-col items-center justify-center py-4 cursor-pointer"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <Upload className="w-10 h-10 text-gray-400 mb-2" />
                                    <p className="text-gray-600 font-medium">Nhấn để tải lên CV</p>
                                    <p className="text-gray-400 text-sm mt-1">PDF, DOC, DOCX (Tối đa 5MB)</p>
                                </div>
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>
                        {errors.cvFile && (
                            <p className="text-red-500 text-sm flex items-center gap-1">
                                <span className="text-lg">⚠</span>
                                {errors.cvFile}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            className="flex-1 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
                        >
                            Hủy
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Đang cập nhật...
                                </>
                            ) : (
                                "Cập Nhật"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Component InputField được đưa ra ngoài
const InputField = ({ label, icon: Icon, name, type = "text", placeholder, min, max, step, value, onChange, error }) => (
    <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Icon className="w-4 h-4 text-blue-600" />
            {label}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            min={min}
            max={max}
            step={step}
            className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${error
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
                }`}
        />
        {error && (
            <p className="text-red-500 text-sm flex items-center gap-1">
                <span className="text-lg">⚠</span>
                {error}
            </p>
        )}
    </div>
)