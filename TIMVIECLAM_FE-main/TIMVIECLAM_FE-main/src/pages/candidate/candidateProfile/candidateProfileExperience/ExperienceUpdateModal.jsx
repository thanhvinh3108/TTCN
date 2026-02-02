import { useState, useEffect } from "react"
import { candidateExperiencesCreateHooks } from "../../../../hooks/candidate/candidateProfile/candidateExperience/candidateExperiencesCreateHooks"
import {updateCandidateExperienceHooks} from "../../../../hooks/candidate/candidateProfile/candidateExperience/updateCandidateExperienceHooks"

const initialData = {
    companyName: "",
    position: "",
    startDate: "",
    endDate: "",
    description: "",
    isCurrent: false
}

export default function ExperiencesUpdateModal({ type, isOpen, onClose, existingData = null }) {
    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const isUpdateMode = type === 1
    const modalTitle = isUpdateMode ? "Cập nhật kinh nghiệm làm việc" : "Thêm kinh nghiệm làm việc"
    const modalDescription = isUpdateMode
        ? "Cập nhật thông tin kinh nghiệm làm việc của bạn."
        : "Thêm một kinh nghiệm làm việc mới vào hồ sơ."

    const submitButtonText = isUpdateMode ? "Lưu thay đổi" : "Thêm mới"

    // Reset form khi mở modal
    useEffect(() => {
        if (isOpen) {
            if (isUpdateMode && existingData) {
                setFormData({
                    ...initialData,
                    ...existingData,
                    // Đảm bảo isCurrent là boolean
                    isCurrent: Boolean(existingData.isCurrent)
                })
            } else {
                setFormData(initialData)
            }
            setErrors({})
        }
    }, [isOpen, isUpdateMode, existingData])

    // Đóng modal bằng phím Escape
    useEffect(() => {
        if (!isOpen) return
        const handleEsc = (e) => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", handleEsc)
        return () => window.removeEventListener("keydown", handleEsc)
    }, [isOpen, onClose])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))

        // Xóa lỗi khi người dùng bắt đầu nhập
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.companyName.trim()) newErrors.companyName = "Vui lòng nhập tên công ty"
        if (!formData.position.trim()) newErrors.position = "Vui lòng nhập vị trí công việc"
        if (!formData.startDate) newErrors.startDate = "Vui lòng chọn ngày bắt đầu"

        // Nếu không phải đang làm việc hiện tại → bắt buộc có endDate
        if (!formData.isCurrent && !formData.endDate) {
            newErrors.endDate = "Vui lòng chọn ngày kết thúc hoặc chọn 'Đang làm việc'"
        }

        // Kiểm tra ngày kết thúc phải sau ngày bắt đầu
        if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
            newErrors.endDate = "Ngày kết thúc phải sau ngày bắt đầu"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validateForm()) return

        setIsSubmitting(true)

        if (type === 2)
            await candidateExperiencesCreateHooks(formData);

        if(type===1)
            await updateCandidateExperienceHooks(existingData.experienceID,formData);

        setIsSubmitting(false)
        onClose()
    }

    const handleReset = () => {
        if (isUpdateMode && existingData) {
            setFormData({ ...initialData, ...existingData, isCurrent: Boolean(existingData.isCurrent) })
        } else {
            setFormData(initialData)
        }
        setErrors({})
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose()
    }

    if (!isOpen) return null

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
        >
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-screen overflow-y-auto">
                {/* Nút đóng */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
                    aria-label="Đóng"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </button>

                <h2 id="experience-modal-title" className="text-2xl font-bold text-gray-900 mb-2">
                    {modalTitle}
                </h2>
                <p className="text-sm text-gray-600 mb-6">{modalDescription}</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Tên công ty */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tên công ty <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="VD: Công ty ABC"
                        />
                        {errors.companyName && <p className="text-sm text-red-600 mt-1">{errors.companyName}</p>}
                    </div>

                    {/* Vị trí */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Vị trí công việc <span className="text-red-500">*</span>
                        </label>
                        <input
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="VD: Lập trình viên Frontend"
                        />
                        {errors.position && <p className="text-sm text-red-600 mt-1">{errors.position}</p>}
                    </div>

                    {/* Ngày bắt đầu & kết thúc */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Ngày bắt đầu <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            {errors.startDate && <p className="text-sm text-red-600 mt-1">{errors.startDate}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Ngày kết thúc {!formData.isCurrent && <span className="text-red-500">*</span>}
                            </label>
                            <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                disabled={formData.isCurrent}
                                className={`w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${formData.isCurrent ? 'bg-gray-100 cursor-not-allowed' : ''}`}
                            />
                            {errors.endDate && <p className="text-sm text-red-600 mt-1">{errors.endDate}</p>}
                        </div>
                    </div>

                    {/* Checkbox: Đang làm việc tại đây */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isCurrent"
                            name="isCurrent"
                            checked={formData.isCurrent}
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        />
                        <label htmlFor="isCurrent" className="ml-2 text-sm text-gray-700">
                            Tôi hiện đang làm việc tại đây
                        </label>
                    </div>

                    {/* Mô tả công việc */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Mô tả công việc
                        </label>
                        <textarea
                            name="description"
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Mô tả nhiệm vụ, thành tựu nổi bật..."
                            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Nút hành động */}
                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={isSubmitting}
                            className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition"
                        >
                            Đặt lại
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400 transition"
                        >
                            {isSubmitting ? "Đang lưu..." : submitButtonText}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}