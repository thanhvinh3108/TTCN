import { useState, useEffect } from "react"
import {candidateEducationCreateHooks} from "../../../../hooks/candidate/candidateProfile/candidateEducation/candidateEducationCreateHooks"
import {updateEducationHooks} from "../../../../hooks/candidate/candidateProfile/candidateEducation/updateEducationHooks"

const initialData = {
    institutionName: "",
    degree: "",
    major: "",
    startDate: "",
    endDate: "",
    description: "",
}

export default function EducationUpdateModal({ type, isOpen, onClose, existingData = null }) {
    const [formData, setFormData] = useState(initialData)
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)

    const isUpdateMode = type === 1
    const modalTitle = isUpdateMode ? "Cập nhật thông tin học vấn" : "Thêm mới thông tin học vấn"
    const modalDescription = isUpdateMode
        ? "Điền đầy đủ thông tin học vấn của bạn. Nhấn Lưu để cập nhật."
        : "Điền đầy đủ thông tin học vấn mới. Nhấn Lưu để thêm."
    const submitButtonText = isUpdateMode ? "Lưu thay đổi" : "Thêm mới"

    useEffect(() => {
        if (isOpen) {
            if (isUpdateMode && existingData) {
                setFormData(existingData)
            } else {
                setFormData(initialData)
            }
            setErrors({})
        }
    }, [isOpen, isUpdateMode, existingData])

    // Close on Escape
    useEffect(() => {
        if (!isOpen) return
        const onKey = (e) => {
            if (e.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [isOpen, onClose])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.institutionName.trim()) newErrors.institutionName = "Vui lòng nhập tên trường"
        if (!formData.degree.trim()) newErrors.degree = "Vui lòng nhập bằng cấp"
        if (!formData.major.trim()) newErrors.major = "Vui lòng nhập chuyên ngành"
        if (!formData.startDate) newErrors.startDate = "Vui lòng chọn ngày bắt đầu"
        if (!formData.endDate) newErrors.endDate = "Vui lòng chọn ngày kết thúc"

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
        if(type===2)
            await candidateEducationCreateHooks(formData);

        if(type===1)
            await updateEducationHooks(existingData.educationID,formData);

        setIsSubmitting(false)
        onClose();
    }

    if (!isOpen) return null

    const handleReset = () => {
        if (isUpdateMode && existingData) setFormData(existingData)
        else setFormData(initialData)
        setErrors({})
    }

    // Close when clicking backdrop (only if click outside modal)
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={handleBackdropClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="education-modal-title"
        >
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-lg relative">
                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Đóng"
                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100"
                >
                    {/* simple X */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path
                            fillRule="evenodd"
                            d="M10 8.586L15.293 3.293a1 1 0 111.414 1.414L11.414 10l5.293 5.293a1 1 0 01-1.414 1.414L10 11.414l-5.293 5.293a1 1 0 01-1.414-1.414L8.586 10 3.293 4.707A1 1 0 014.707 3.293L10 8.586z"
                            clipRule="evenodd"
                        />
                    </svg>
                </button>

                <h2 id="education-modal-title" className="text-xl font-semibold">{modalTitle}</h2>
                <p className="text-sm text-gray-600 mb-4">{modalDescription}</p>

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4">
                        <div className="grid gap-1">
                            <label htmlFor="institutionName">
                                Tên trường <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="institutionName"
                                name="institutionName"
                                className="border p-2 rounded"
                                value={formData.institutionName}
                                onChange={handleChange}
                                placeholder="Nhập tên trường"
                            />
                            {errors.institutionName && (
                                <p className="text-sm text-red-500">{errors.institutionName}</p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="degree">
                                Bằng cấp <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="degree"
                                name="degree"
                                className="border p-2 rounded"
                                value={formData.degree}
                                onChange={handleChange}
                                placeholder="VD: Cử nhân..."
                            />
                            {errors.degree && (
                                <p className="text-sm text-red-500">{errors.degree}</p>
                            )}
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="major">
                                Chuyên ngành <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="major"
                                name="major"
                                className="border p-2 rounded"
                                value={formData.major}
                                onChange={handleChange}
                                placeholder="Nhập chuyên ngành"
                            />
                            {errors.major && (
                                <p className="text-sm text-red-500">{errors.major}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-1">
                                <label htmlFor="startDate">
                                    Ngày bắt đầu <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    id="startDate"
                                    name="startDate"
                                    className="border p-2 rounded"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                />
                                {errors.startDate && (
                                    <p className="text-sm text-red-500">{errors.startDate}</p>
                                )}
                            </div>

                            <div className="grid gap-1">
                                <label htmlFor="endDate">
                                    Ngày kết thúc <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    id="endDate"
                                    name="endDate"
                                    className="border p-2 rounded"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                />
                                {errors.endDate && (
                                    <p className="text-sm text-red-500">{errors.endDate}</p>
                                )}
                            </div>
                        </div>

                        <div className="grid gap-1">
                            <label htmlFor="description">Mô tả</label>
                            <textarea
                                id="description"
                                name="description"
                                rows={3}
                                className="border p-2 rounded"
                                placeholder="Mô tả quá trình học..."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={isSubmitting}
                            className="px-4 py-2 border rounded"
                        >
                            Đặt lại
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            {isSubmitting ? "Đang lưu..." : submitButtonText}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
