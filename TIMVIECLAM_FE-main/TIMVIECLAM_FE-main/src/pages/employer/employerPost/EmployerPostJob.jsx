import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Briefcase, MapPin, DollarSign, Users, Calendar, CheckCircle2 } from "lucide-react";
import { createEmployJobPostHooks } from "@/hooks/employ/employerPost/createEmployJobPostHooks";

const STEPS = [
  { id: 1, name: "Thông tin cơ bản", icon: Briefcase },
  { id: 2, name: "Yêu cầu & Kỹ năng", icon: Users },
  { id: 3, name: "Lương & Địa điểm", icon: DollarSign },
  { id: 4, name: "Chi tiết khác", icon: Calendar },
];

const defaultForm = {
  jobTitle: "",
  jobDescription: "",
  requirements: "",
  benefits: "",
  salaryMin: 0,
  salaryMax: 0,
  salaryType: "VND",
  jobType: "",
  location: "",
  industry: "",
  experienceLevel: "",
  yearsOfExperienceRequired: 0,
  educationLevel: "",
  vacancyCount: 1,
  applicationDeadline: "",
  workingHours: "",
  genderRequirement: "Không yêu cầu",
  detailedAddresses: [],
  requiredSkills: [],
  tags: [],
  careerGrowth: "",
  status: "Active"
};

const WORKING_DAYS = [
  { id: "mon", label: "T2", fullName: "Thứ 2" },
  { id: "tue", label: "T3", fullName: "Thứ 3" },
  { id: "wed", label: "T4", fullName: "Thứ 4" },
  { id: "thu", label: "T5", fullName: "Thứ 5" },
  { id: "fri", label: "T6", fullName: "Thứ 6" },
  { id: "sat", label: "T7", fullName: "Thứ 7" },
  { id: "sun", label: "CN", fullName: "Chủ nhật" },
];

export default function EmployerPostJob() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState(defaultForm);

  const [addressInput, setAddressInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [tagInput, setTagInput] = useState("");
  
  // Display values for salary inputs (formatted with commas)
  const [salaryMinDisplay, setSalaryMinDisplay] = useState("");
  const [salaryMaxDisplay, setSalaryMaxDisplay] = useState("");

  // Working hours state
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("17:00");
  const [selectedDays, setSelectedDays] = useState(["mon", "tue", "wed", "thu", "fri"]);

  // Format number with thousand separators
  const formatNumber = (value) => {
    if (!value) return "";
    const number = value.toString().replace(/[^\d]/g, "");
    return number.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Parse formatted string back to number
  const parseNumber = (value) => {
    if (!value) return 0;
    return parseFloat(value.replace(/,/g, "")) || 0;
  };

  // Handle salary input change
  const handleSalaryChange = (field, displaySetter, value) => {
    const formatted = formatNumber(value);
    displaySetter(formatted);
    updateFormData(field, parseNumber(value));
  };

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addArrayItem = (field, value) => {
    if (value.trim()) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], value.trim()],
      }));
    }
  };

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  // Format working hours string whenever time or days change
  useEffect(() => {
    const formatWorkingHours = () => {
      if (selectedDays.length === 0) {
        updateFormData("workingHours", "");
        return;
      }

      // Find consecutive day ranges
      const dayIndexMap = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };
      const sortedDays = [...selectedDays].sort((a, b) => dayIndexMap[a] - dayIndexMap[b]);
      
      let dayString = "";
      if (sortedDays.length === 7) {
        dayString = "Tất cả các ngày";
      } else if (sortedDays.length === 1) {
        dayString = WORKING_DAYS.find(d => d.id === sortedDays[0])?.fullName || "";
      } else {
        // Check if days are consecutive
        let isConsecutive = true;
        for (let i = 1; i < sortedDays.length; i++) {
          if (dayIndexMap[sortedDays[i]] - dayIndexMap[sortedDays[i - 1]] !== 1) {
            isConsecutive = false;
            break;
          }
        }

        if (isConsecutive) {
          const firstDay = WORKING_DAYS.find(d => d.id === sortedDays[0])?.fullName;
          const lastDay = WORKING_DAYS.find(d => d.id === sortedDays[sortedDays.length - 1])?.fullName;
          dayString = `${firstDay} - ${lastDay}`;
        } else {
          dayString = sortedDays
            .map(id => WORKING_DAYS.find(d => d.id === id)?.fullName)
            .join(", ");
        }
      }

      const formattedString = `${startTime} - ${endTime}, ${dayString}`;
      updateFormData("workingHours", formattedString);
    };

    formatWorkingHours();
  }, [startTime, endTime, selectedDays]);

  const toggleDay = (dayId) => {
    setSelectedDays(prev => 
      prev.includes(dayId) 
        ? prev.filter(d => d !== dayId)
        : [...prev, dayId]
    );
  };

  const selectWeekdays = () => {
    setSelectedDays(["mon", "tue", "wed", "thu", "fri"]);
  };

  const selectAllDays = () => {
    setSelectedDays(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const res = await createEmployJobPostHooks(formData);
    setIsSubmitting(false);
    if (res.status === 1) {
      setFormData({ ...defaultForm });

      // reset các input tạm
      setAddressInput("");
      setSkillInput("");
      setTagInput("");
      setSalaryMinDisplay("");
      setSalaryMaxDisplay("");
      setStartTime("08:00");
      setEndTime("17:00");
      setSelectedDays(["mon", "tue", "wed", "thu", "fri"]);
      setCurrentStep(1);
    }
  };

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="space-y-6 py-5 px-3">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <div key={step.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">

                <div
                  className={`
              flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-200
              ${isCompleted
                      ? "bg-[#0A47A9] border-[#0A47A9] text-white shadow-sm"
                      : isActive
                        ? "border-[#0A47A9] bg-blue-50 text-[#0A47A9]"
                        : "border-gray-300 bg-gray-100 text-gray-400"
                    }
            `}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : (
                    <Icon className="h-6 w-6" />
                  )}
                </div>

                <span
                  className={`
              mt-2 hidden text-sm font-medium md:block transition-colors
              ${isActive
                      ? "text-[#0A47A9]"
                      : isCompleted
                        ? "text-gray-800"
                        : "text-gray-400"
                    }
            `}
                >
                  {step.name}
                </span>
              </div>

              {/* LINE CONNECTOR */}
              {index < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 transition-colors duration-300 ${isCompleted ? "bg-[#0A47A9]" : "bg-gray-300"
                    }`}
                />
              )}
            </div>
          );
        })}
      </div>



      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{STEPS[currentStep - 1].name}</CardTitle>
          <CardDescription>
            Bước {currentStep} trong {STEPS.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Thông tin cơ bản */}
          {currentStep === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Tiêu đề công việc *</Label>
                <Input
                  id="jobTitle"
                  placeholder="VD: Senior Full Stack Developer"
                  value={formData.jobTitle}
                  onChange={(e) => updateFormData("jobTitle", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobDescription">Mô tả công việc *</Label>
                <Textarea
                  id="jobDescription"
                  placeholder="Mô tả chi tiết về công việc, nhiệm vụ chính..."
                  rows={6}
                  value={formData.jobDescription}
                  onChange={(e) => updateFormData("jobDescription", e.target.value)}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="jobType">Loại hình công việc *</Label>
                  <Select value={formData.jobType} onValueChange={(value) => updateFormData("jobType", value)}>
                    <SelectTrigger id="jobType">
                      <SelectValue placeholder="Chọn loại hình" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Remote">Từ xa</SelectItem>
                      <SelectItem value="Contract">Hợp đồng</SelectItem>
                      <SelectItem value="Freelance">Freelance</SelectItem>
                      <SelectItem value="Internship">Thực tập</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Ngành nghề *</Label>
                  <Input
                    id="industry"
                    placeholder="VD: Công nghệ thông tin"
                    value={formData.industry}
                    onChange={(e) => updateFormData("industry", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="benefits">Phúc lợi</Label>
                <Textarea
                  id="benefits"
                  placeholder="Mô tả các phúc lợi, đãi ngộ cho nhân viên..."
                  rows={4}
                  value={formData.benefits}
                  onChange={(e) => updateFormData("benefits", e.target.value)}
                />
              </div>
            </>
          )}

          {/* Step 2: Yêu cầu & Kỹ năng */}
          {currentStep === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="requirements">Yêu cầu công việc *</Label>
                <Textarea
                  id="requirements"
                  placeholder="Các yêu cầu, kỹ năng cần thiết cho vị trí..."
                  rows={6}
                  value={formData.requirements}
                  onChange={(e) => updateFormData("requirements", e.target.value)}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="experienceLevel">Cấp độ kinh nghiệm *</Label>
                  <Select
                    value={formData.experienceLevel}
                    onValueChange={(value) => updateFormData("experienceLevel", value)}
                  >
                    <SelectTrigger id="experienceLevel">
                      <SelectValue placeholder="Chọn cấp độ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Intern">Thực tập sinh</SelectItem>
                      <SelectItem value="Entry Level">Mới ra trường</SelectItem>
                      <SelectItem value="Junior">Junior</SelectItem>
                      <SelectItem value="Mid-Level">Mid-Level</SelectItem>
                      <SelectItem value="Senior">Senior</SelectItem>
                      <SelectItem value="Lead">Lead/Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="yearsOfExperience">Số năm kinh nghiệm</Label>
                  <Input
                    id="yearsOfExperience"
                    type="number"
                    min="0"
                    value={formData.yearsOfExperienceRequired}
                    onChange={(e) => updateFormData("yearsOfExperienceRequired", parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="educationLevel">Trình độ học vấn</Label>
                <Select
                  value={formData.educationLevel}
                  onValueChange={(value) => updateFormData("educationLevel", value)}
                >
                  <SelectTrigger id="educationLevel">
                    <SelectValue placeholder="Chọn trình độ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Không yêu cầu">Không yêu cầu</SelectItem>
                    <SelectItem value="THPT">Trung học phổ thông</SelectItem>
                    <SelectItem value="Trung cấp">Trung cấp</SelectItem>
                    <SelectItem value="Cao đẳng">Cao đẳng</SelectItem>
                    <SelectItem value="Đại học">Đại học</SelectItem>
                    <SelectItem value="Thạc sĩ">Thạc sĩ</SelectItem>
                    <SelectItem value="Tiến sĩ">Tiến sĩ</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requiredSkills">Kỹ năng yêu cầu</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nhập kỹ năng và nhấn Thêm"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addArrayItem("requiredSkills", skillInput);
                        setSkillInput("");
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      addArrayItem("requiredSkills", skillInput);
                      setSkillInput("");
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.requiredSkills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="gap-1">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeArrayItem("requiredSkills", index)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Step 3: Lương & Địa điểm */}
          {currentStep === 3 && (
            <>
              <div className="space-y-4">
                <Label>Mức lương *</Label>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="salaryMin" className="text-sm text-muted-foreground">
                      Lương tối thiểu
                    </Label>
                    <div className="relative">
                      <Input
                        id="salaryMin"
                        type="text"
                        inputMode="numeric"
                        placeholder="0"
                        className="pr-16"
                        value={salaryMinDisplay}
                        onChange={(e) => handleSalaryChange("salaryMin", setSalaryMinDisplay, e.target.value)}
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center">
                        <Select 
                          value={formData.salaryType} 
                          onValueChange={(value) => updateFormData("salaryType", value)}
                        >
                          <SelectTrigger className="h-full border-0 border-l rounded-l-none bg-muted/50 w-[70px] focus:ring-0 focus:ring-offset-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="VND">VND</SelectItem>
                            <SelectItem value="USD">USD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salaryMax" className="text-sm text-muted-foreground">
                      Lương tối đa
                    </Label>
                    <div className="relative">
                      <Input
                        id="salaryMax"
                        type="text"
                        inputMode="numeric"
                        placeholder="0"
                        className="pr-16"
                        value={salaryMaxDisplay}
                        onChange={(e) => handleSalaryChange("salaryMax", setSalaryMaxDisplay, e.target.value)}
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center">
                        <Select 
                          value={formData.salaryType} 
                          onValueChange={(value) => updateFormData("salaryType", value)}
                        >
                          <SelectTrigger className="h-full border-0 border-l rounded-l-none bg-muted/50 w-[70px] focus:ring-0 focus:ring-offset-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="VND">VND</SelectItem>
                            <SelectItem value="USD">USD</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Địa điểm làm việc *</Label>
                <Input
                  id="location"
                  placeholder="VD: Hà Nội, TP.HCM"
                  value={formData.location}
                  onChange={(e) => updateFormData("location", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="detailedAddresses">Địa chỉ chi tiết</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nhập địa chỉ và nhấn Thêm"
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addArrayItem("detailedAddresses", addressInput);
                        setAddressInput("");
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      addArrayItem("detailedAddresses", addressInput);
                      setAddressInput("");
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 mt-2">
                  {formData.detailedAddresses.map((address, index) => (
                    <div key={index} className="flex items-center justify-between rounded-md border bg-muted/50 p-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{address}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeArrayItem("detailedAddresses", index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Giờ làm việc</Label>
                <div className="space-y-4 rounded-lg border p-4">
                  {/* Time selection */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startTime" className="text-sm text-muted-foreground">
                        Giờ bắt đầu
                      </Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endTime" className="text-sm text-muted-foreground">
                        Giờ kết thúc
                      </Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Day selection */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm text-muted-foreground">Ngày làm việc</Label>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={selectWeekdays}
                          className="text-xs h-7"
                        >
                          T2 - T6
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={selectAllDays}
                          className="text-xs h-7"
                        >
                          Tất cả
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {WORKING_DAYS.map((day) => (
                        <div
                          key={day.id}
                          onClick={() => toggleDay(day.id)}
                          className={`
                            flex items-center justify-center w-12 h-10 rounded-md border cursor-pointer transition-colors
                            ${selectedDays.includes(day.id)
                              ? "bg-[#0A47A9] text-white border-[#0A47A9]"
                              : "bg-background hover:bg-muted border-input"
                            }
                          `}
                        >
                          <span className="text-sm font-medium">{day.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Preview */}
                  {formData.workingHours && (
                    <div className="pt-2 border-t">
                      <p className="text-sm text-muted-foreground">
                        <span className="text-foreground">{formData.workingHours}</span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Step 4: Chi tiết khác */}
          {currentStep === 4 && (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="vacancyCount">Số lượng tuyển dụng</Label>
                  <Input
                    id="vacancyCount"
                    type="number"
                    min="1"
                    value={formData.vacancyCount}
                    onChange={(e) => updateFormData("vacancyCount", parseInt(e.target.value) || 1)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="applicationDeadline">Hạn nộp hồ sơ</Label>
                  <Input
                    id="applicationDeadline"
                    type="date"
                    value={formData.applicationDeadline}
                    onChange={(e) => updateFormData("applicationDeadline", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="genderRequirement">Yêu cầu giới tính</Label>
                <Select
                  value={formData.genderRequirement}
                  onValueChange={(value) => updateFormData("genderRequirement", value)}
                >
                  <SelectTrigger id="genderRequirement">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Không yêu cầu">Không yêu cầu</SelectItem>
                    <SelectItem value="Nam">Nam</SelectItem>
                    <SelectItem value="Nữ">Nữ</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="careerGrowth">Cơ hội phát triển</Label>
                <Textarea
                  id="careerGrowth"
                  placeholder="Mô tả cơ hội thăng tiến, phát triển nghề nghiệp..."
                  rows={4}
                  value={formData.careerGrowth}
                  onChange={(e) => updateFormData("careerGrowth", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nhập tag và nhấn Thêm"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addArrayItem("tags", tagInput);
                        setTagInput("");
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      addArrayItem("tags", tagInput);
                      setTagInput("");
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag, index) => (
                    <Badge key={index} className="gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeArrayItem("tags", index)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons */}

          <div className="flex justify-between pt-6">

            <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 1}>
              Quay lại
            </Button>

            <div className="flex gap-x-2">
              <Select value={formData.status} onValueChange={(value) => updateFormData("status", value)}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Chọn loại hình" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Nháp</SelectItem>
                  <SelectItem value="Active">Đăng tuyển</SelectItem>
                </SelectContent>
              </Select>
              {currentStep < STEPS.length ? (
                <Button type="button" onClick={nextStep}
                  className="bg-blue-800/90 hover:bg-blue-700 text-white">
                  Tiếp theo
                </Button>
              ) : (
                <Button type="button" onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? "Đang đăng..." : "Đăng tin"}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}