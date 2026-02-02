import axios from "axios";
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore";
import { toast } from "react-toastify"

const API_URL = import.meta.env.VITE_API_URL || "https://localhost:3412"

export const candidateInfoJobHooks = async (formData) => {
    try {
        const token = localStorage.getItem("token");
        
        // Tạo FormData object
        const data = new FormData();
        
        // Thêm các trường thông tin cơ bản - đảm bảo đúng định dạng
        data.append("DesiredPosition", formData.desiredPosition?.trim() || "");
        data.append("DesiredSalary", formData.desiredSalary?.toString() || "0");
        data.append("YearsOfExperience", formData.yearsOfExperience?.toString() || "0");
        data.append("JobType", formData.jobType || "");
        data.append("DesiredLocation", formData.desiredLocation?.trim() || "");
        
        // Thêm skills - mỗi skill là một field riêng biệt
        if (formData.skills && formData.skills.length > 0) {
            formData.skills.forEach(skill => {
                data.append("Skills", skill.trim());
            });
        }
        
        // Thêm CV file nếu có - QUAN TRỌNG: chỉ gửi khi có file mới
        if (formData.cvFile) {
            data.append("CVFile", formData.cvFile);
            data.append("CVFileName", formData.cvFileName || formData.cvFile.name);
        }
        // Bỏ phần else - không gửi CVFileName nếu không có file mới

        // Debug: Log FormData contents
        console.log("=== FormData Debug ===");
        for (let [key, value] of data.entries()) {
            console.log(`${key}:`, value);
        }

        const response = await axios.put(
            `${API_URL}/api/candidate/profile`,
            data,
            {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        )

        if (response.status === 200 && response.data.isSuccess) {
            toast.success(response.data.message || "Cập nhật thông tin nghề nghiệp thành công!")
            
            // Reload trang để cập nhật dữ liệu mới
            setTimeout(() => {
                window.location.reload()
            }, 1000)
            
            return response.data
        } else {
            throw new Error(response.data.message || "Cập nhật thất bại")
        }
    } catch (error) {
        console.error("=== Error Details ===");
        console.error("Status:", error.response?.status);
        console.error("Response Data:", error.response?.data);
        console.error("Validation Errors:", error.response?.data?.errors); // THÊM DÒNG NÀY
        console.error("Error Message:", error.response?.data?.message || error.message);
        
        // Format validation errors nếu có
        let errorMessage = error.response?.data?.title || error.message || "Có lỗi xảy ra khi cập nhật thông tin!";
        
        if (error.response?.data?.errors) {
            const validationErrors = error.response.data.errors;
            const errorMessages = Object.entries(validationErrors)
                .map(([field, messages]) => `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`)
                .join('\n');
            errorMessage = `Validation errors:\n${errorMessages}`;
        }
        
        toast.error(errorMessage)
        throw error
    }
}