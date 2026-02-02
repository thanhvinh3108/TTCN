import { useState } from "react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { X, ChevronDown } from "lucide-react"
import { updateEmployValueJobSerHooks } from "@/hooks/employ/employerPost/updateEmployValueJobHooks"

export default function EmployerUpdateValueMyJob({ open, onOpenChange, initialData }) {
    const [formData, setFormData] = useState(
        initialData || {
            jobTitle: "",
            jobDescription: "",
            requirements: "",
            benefits: "",
            salaryMin: 0,
            salaryMax: 0,
            salaryType: "VND",
            jobType: "Full-time",
            location: "",
            industry: "",
            experienceLevel: "Fresher",
            yearsOfExperienceRequired: 0,
            educationLevel: "Cao đẳng",
            vacancyCount: 1,
            applicationDeadline: new Date().toISOString().split("T")[0],
            workingHours: "",
            genderRequirement: "Không yêu cầu",
            detailedAddresses: [],
            requiredSkills: [],
            tags: [],
            careerGrowth: "",
        }
    )

    const [newSkill, setNewSkill] = useState("")
    const [newTag, setNewTag] = useState("")
    const [newAddress, setNewAddress] = useState("")

    const handleInputChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }

    const handleAddItem = (field, value) => {
        if (value.trim()) {
            setFormData((prev) => ({
                ...prev,
                [field]: [...prev[field], value.trim()],
            }))
        }
    }

    const handleRemoveItem = (field, index) => {
        setFormData((prev) => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index),
        }))
    }

    const handleSubmit = async () => {
        await updateEmployValueJobSerHooks(initialData.jobPostingID, formData)
        onOpenChange(false)
    }

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <AlertDialogHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <AlertDialogTitle>Chỉnh sửa thông tin công việc</AlertDialogTitle>
                            <AlertDialogDescription>
                                Chỉnh sửa các thông tin chi tiết của công việc
                            </AlertDialogDescription>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onOpenChange(false)}
                            className="h-6 w-6 p-0"
                        >
                            <X className="h-8 w-8" />
                        </Button>
                    </div>
                </AlertDialogHeader>

                <div className="space-y-6 py-4">
                    {/* Basic Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Thông tin cơ bản</h3>

                        <div className="space-y-2">
                            <Label htmlFor="jobTitle">Tên công việc *</Label>
                            <Input
                                id="jobTitle"
                                value={formData.jobTitle}
                                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="jobDescription">Mô tả công việc *</Label>
                            <Textarea
                                id="jobDescription"
                                value={formData.jobDescription}
                                onChange={(e) => handleInputChange("jobDescription", e.target.value)}
                                rows={4}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="requirements">Yêu cầu *</Label>
                            <Textarea
                                id="requirements"
                                value={formData.requirements}
                                onChange={(e) => handleInputChange("requirements", e.target.value)}
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="benefits">Lợi ích *</Label>
                            <Textarea
                                id="benefits"
                                value={formData.benefits}
                                onChange={(e) => handleInputChange("benefits", e.target.value)}
                                rows={3}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="industry">Ngành nghề *</Label>
                            <Input
                                id="industry"
                                value={formData.industry}
                                onChange={(e) => handleInputChange("industry", e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Salary Information */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Thông tin lương</h3>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="salaryMin">Lương tối thiểu *</Label>
                                <Input
                                    id="salaryMin"
                                    type="number"
                                    value={formData.salaryMin}
                                    onChange={(e) => handleInputChange("salaryMin", Number(e.target.value))}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="salaryMax">Lương tối đa *</Label>
                                <Input
                                    id="salaryMax"
                                    type="number"
                                    value={formData.salaryMax}
                                    onChange={(e) => handleInputChange("salaryMax", Number(e.target.value))}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Đơn vị lương *</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            {formData.salaryType}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[200px]">
                                        <DropdownMenuItem onClick={() => handleInputChange("salaryType", "VND")}>
                                            VND
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("salaryType", "USD")}>
                                            USD
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("salaryType", "Thỏa thuận")}>
                                            Thỏa thuận
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>

                    {/* Job Details */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Chi tiết công việc</h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Loại công việc *</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            {formData.jobType}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[200px]">
                                        <DropdownMenuItem onClick={() => handleInputChange("jobType", "Full-time")}>
                                            Full-time
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("jobType", "Part-time")}>
                                            Part-time
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("jobType", "Contract")}>
                                            Contract
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("jobType", "Freelance")}>
                                            Freelance
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("jobType", "Internship")}>
                                            Internship
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="location">Địa điểm *</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => handleInputChange("location", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Cấp độ kinh nghiệm *</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            {formData.experienceLevel}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[200px]">
                                        <DropdownMenuItem onClick={() => handleInputChange("experienceLevel", "Fresher")}>
                                            Fresher
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("experienceLevel", "Junior")}>
                                            Junior
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("experienceLevel", "Middle")}>
                                            Middle
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("experienceLevel", "Senior")}>
                                            Senior
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("experienceLevel", "Manager")}>
                                            Manager
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="yearsOfExperience">Số năm kinh nghiệm *</Label>
                                <Input
                                    id="yearsOfExperience"
                                    type="number"
                                    value={formData.yearsOfExperienceRequired}
                                    onChange={(e) => handleInputChange("yearsOfExperienceRequired", Number(e.target.value))}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Trình độ học vấn *</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            {formData.educationLevel}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[200px]">
                                        <DropdownMenuItem onClick={() => handleInputChange("educationLevel", "Trung cấp")}>
                                            Trung cấp
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("educationLevel", "Cao đẳng")}>
                                            Cao đẳng
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("educationLevel", "Đại học")}>
                                            Đại học
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("educationLevel", "Thạc sĩ")}>
                                            Thạc sĩ
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("educationLevel", "Tiến sĩ")}>
                                            Tiến sĩ
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="space-y-2">
                                <Label>Yêu cầu giới tính *</Label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-full justify-between">
                                            {formData.genderRequirement}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-[200px]">
                                        <DropdownMenuItem onClick={() => handleInputChange("genderRequirement", "Không yêu cầu")}>
                                            Không yêu cầu
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("genderRequirement", "Nam")}>
                                            Nam
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleInputChange("genderRequirement", "Nữ")}>
                                            Nữ
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="vacancyCount">Số lượng tuyển *</Label>
                                <Input
                                    id="vacancyCount"
                                    type="number"
                                    value={formData.vacancyCount}
                                    onChange={(e) => handleInputChange("vacancyCount", Number(e.target.value))}
                                    min={1}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="applicationDeadline">Hạn nộp hồ sơ *</Label>
                                <Input
                                    id="applicationDeadline"
                                    type="date"
                                    value={formData.applicationDeadline}
                                    onChange={(e) => handleInputChange("applicationDeadline", e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="workingHours">Giờ làm việc *</Label>
                            <Input
                                id="workingHours"
                                value={formData.workingHours}
                                onChange={(e) => handleInputChange("workingHours", e.target.value)}
                                placeholder="Ví dụ: 8:00 - 17:00, Thứ 2 - Thứ 6"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="careerGrowth">Cơ hội phát triển *</Label>
                            <Textarea
                                id="careerGrowth"
                                value={formData.careerGrowth}
                                onChange={(e) => handleInputChange("careerGrowth", e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Kỹ năng yêu cầu</h3>

                        <div className="flex gap-2">
                            <Input
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                placeholder="Nhập kỹ năng"
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault()
                                        handleAddItem("requiredSkills", newSkill)
                                        setNewSkill("")
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                onClick={() => {
                                    handleAddItem("requiredSkills", newSkill)
                                    setNewSkill("")
                                }}
                            >
                                Thêm
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {formData.requiredSkills &&
                                formData.requiredSkills.map((skill, index) => (
                                    <Badge key={index} variant="secondary" className="gap-1 pr-1">
                                        <span>{skill}</span>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleRemoveItem("requiredSkills", index)
                                            }}
                                            className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                        </div>
                    </div>

                    {/* Tags */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Tags</h3>

                        <div className="flex gap-2">
                            <Input
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                placeholder="Nhập tag"
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault()
                                        handleAddItem("tags", newTag)
                                        setNewTag("")
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                onClick={() => {
                                    handleAddItem("tags", newTag)
                                    setNewTag("")
                                }}
                            >
                                Thêm
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {formData.tags &&
                            formData.tags.map((tag, index) => (
                                <Badge key={index} variant="secondary" className="gap-1 pr-1">
                                    <span>{tag}</span>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleRemoveItem("tags", index)
                                        }}
                                        className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Detailed Addresses */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Địa chỉ chi tiết</h3>

                        <div className="flex gap-2">
                            <Input
                                value={newAddress}
                                onChange={(e) => setNewAddress(e.target.value)}
                                placeholder="Nhập địa chỉ chi tiết"
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault()
                                        handleAddItem("detailedAddresses", newAddress)
                                        setNewAddress("")
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                onClick={() => {
                                    handleAddItem("detailedAddresses", newAddress)
                                    setNewAddress("")
                                }}
                            >
                                Thêm
                            </Button>
                        </div>

                        <div className="space-y-2">
                            {formData.detailedAddresses &&
                                formData.detailedAddresses.map((address, index) => (
                                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-100 rounded">
                                        <span className="flex-1">{address}</span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleRemoveItem("detailedAddresses", index)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>

                <AlertDialogFooter>
                    <AlertDialogCancel>Hủy</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSubmit}>Lưu thay đổi</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}