import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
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
import {
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    EyeOff,
    MapPin,
    Briefcase,
    Clock,
    DollarSign,
    Search,
    Filter,
} from "lucide-react"
import employJobStore from "@/store/employer/employJobStore"
import { deleteEmployJobPostHooks } from "@/hooks/employ/employerPost/deleteEmployJobPostHooks"
import { updateEmployStatusPostHooks } from "@/hooks/employ/employerPost/updateEmployStatusPostHooks"
import EmployerUpdateValueMyJob from "./EmployerUpdateValueMyJob"
import { findByEmployMyJobPosHooks } from "@/hooks/employ/employerPost/findByEmployMyJobPosHooks"
import { getEmployBeforeJobPostHooks } from "@/hooks/employ/employerPost/getEmployBeforeJobPostHooks"


export default function EmployerGetMyJob() {
    const jobEmployer = employJobStore((state) => state.jobEmployer)
    const paging = employJobStore((state) => state.paging)
    const [loading, setLoading] = useState(true)

    //delete
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [selectedJobId, setSelectedJobId] = useState(null)

    //update
    const [statusJobDialogOpen, setStatusJobDialogOpen] = useState(false)
    const [selectedUpdateStatusJobId, setSelectedUpdateStatusJobId] = useState()
    const [selectedUpdateStatusJobValue, setSelectedUpdateStatusJobValue] = useState()

    const [updateValueJobOpen, setUpdateValueJobOpen] = useState(false);
    const [editValueJob, setEditValueJob] = useState();

    // Filter states
    const [searchTerm, setSearchTerm] = useState("")
    const [filterStatus, setFilterStatus] = useState("all")
    const [page, setPage] = useState(paging.pageNumber || 1)
    const pageSize = paging.pageSize || 10;

    const handleSearch = async () => {
        setLoading(true);
        await findByEmployMyJobPosHooks(page, pageSize, searchTerm, filterStatus);
        setLoading(false);
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        const run = async () => {
            await handleSearch();
        };

        run();
    }, [page]);


    const handleGetAllJob = async (e) => {
        e.preventDefault()
        setPage(1)
        setLoading(true)
        await getEmployBeforeJobPostHooks();
        setSearchTerm("")
        setLoading(false)
    }

    const handleDelete = async () => {
        await deleteEmployJobPostHooks(selectedJobId)
        setDeleteDialogOpen(false)
        setSelectedJobId(null)
    }

    const handleToggleStatus = (jobId, currentStatus) => {
        setSelectedUpdateStatusJobId(jobId);
        setSelectedUpdateStatusJobValue(currentStatus)
        setStatusJobDialogOpen(true)
    }

    const handleUpdateStatusJob = async () => {
        await updateEmployStatusPostHooks(selectedUpdateStatusJobId, selectedUpdateStatusJobValue);
    }

    const handleEditValueJob = (job) => {
        setUpdateValueJobOpen(true);
        setEditValueJob(job)
    }

    const openDeleteDialog = (jobId) => {
        setSelectedJobId(jobId)
        setDeleteDialogOpen(true)
    }

    const formatSalary = (min, max, type) => {
        if (min === 0 && max === 0) return "Thỏa thuận"
        return `${min?.toLocaleString()} - ${max?.toLocaleString()} ${type}`
    }

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="text-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                    <p className="mt-4 text-muted-foreground">Đang tải...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Filters */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        Bộ lọc
                        <Button onClick={handleGetAllJob} className={"ml-5 bg-green-500/80 cursor-pointer hover:bg-green-500"}>Tất cả Job</Button>
                    </CardTitle>
                </CardHeader>
                <CardContent >
                    <div className="grid gap-4 md:grid-cols-3">
                        <form className="relative" onSubmit={(e) => {
                            e.preventDefault()
                            setPage(1)
                            handleSearch()
                        }} >

                            <Search type="submit"
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Tìm kiếm công việc..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </form>

                        <Select value={filterStatus} onValueChange={setFilterStatus}>
                            <SelectTrigger>
                                <SelectValue placeholder="Trạng thái" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                                <SelectItem value="Expired">Đã hết hạn</SelectItem>
                                <SelectItem value="Closed">Đã đóng</SelectItem>
                                <SelectItem value="Active">Đang hoạt động</SelectItem>
                                <SelectItem value="Draft">Bản Nháp</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Jobs List */}
            <div className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-6xl">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-balance">Tin tuyển dụng của tôi</h1>
                        <p className="mt-2 text-muted-foreground">Quản lý và theo dõi các tin tuyển dụng đã đăng</p>
                    </div>

                    <div className="space-y-4">
                        {jobEmployer.length === 0 ? (
                            <Card>
                                <CardContent className="flex min-h-[300px] flex-col items-center justify-center py-12">
                                    <Briefcase className="h-16 w-16 text-muted-foreground/50" />
                                    <h3 className="mt-4 text-xl font-semibold">Chưa có tin tuyển dụng</h3>
                                    <p className="mt-2 text-muted-foreground">Bắt đầu đăng tin tuyển dụng đầu tiên của bạn</p>
                                </CardContent>
                            </Card>
                        ) : (
                            jobEmployer
                                .filter((e) => {
                                    if (filterStatus === "all") return true;
                                    return e.status === filterStatus;
                                })
                                .map((job) => (
                                    <Card
                                        key={job.jobPostingID}
                                        className="group border border-border/60 transition-all hover:shadow-lg hover:border-blue-500/50"
                                    >
                                        {/* ================= HEADER ================= */}
                                        <CardHeader className="pb-3">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="space-y-2 min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <CardTitle className="text-xl font-semibold truncate">
                                                            {job.jobTitle}
                                                        </CardTitle>

                                                        <Badge className="bg-blue-500/85">
                                                            {job.status}
                                                        </Badge>

                                                        <Badge className="bg-yellow-500/85" variant="secondary">
                                                            {job.industry}
                                                        </Badge>
                                                    </div>

                                                    <CardDescription className="line-clamp-2 max-w-3xl">
                                                        {job.jobDescription}
                                                    </CardDescription>
                                                </div>

                                                {/* MENU */}
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 opacity-60 group-hover:opacity-100"
                                                        >
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleEditValueJob(job)}>
                                                            <Edit className="mr-2 h-4 w-4" />
                                                            Chỉnh sửa
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleToggleStatus(job.jobPostingID, job.status)}
                                                        >
                                                            <EyeOff className="mr-2 h-4 w-4" />
                                                            Đổi trạng thái
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => openDeleteDialog(job.jobPostingID)}
                                                            className="text-destructive"
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Xóa
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </div>
                                        </CardHeader>

                                        {/* ================= CONTENT ================= */}
                                        <CardContent className="space-y-5">
                                            {/* META INFO */}
                                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                                                <MetaItem icon={Briefcase} text={job.jobType} />
                                                <MetaItem icon={MapPin} text={job.location} />
                                                <MetaItem
                                                    icon={DollarSign}
                                                    text={formatSalary(job.salaryMin, job.salaryMax, job.salaryType)}
                                                />
                                                <MetaItem
                                                    icon={Clock}
                                                    text={`Hạn: ${new Date(job.applicationDeadline).toLocaleDateString("vi-VN")}`}
                                                />
                                            </div>

                                            {/* SKILLS & TAGS */}
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {job.requiredSkills?.length > 0 && (
                                                    <Section title="Yêu cầu">
                                                        {job.requiredSkills.map((skill, i) => (
                                                            <Badge
                                                                key={i}
                                                                className="bg-red-500/90 text-white hover:bg-red-500"
                                                            >
                                                                {skill}
                                                            </Badge>
                                                        ))}
                                                    </Section>
                                                )}


                                                {job.tags?.length > 0 && (
                                                    <Section title="Tags">
                                                        {job.tags.map((tag, i) => (
                                                            <Badge key={i} variant="outline">
                                                                {tag}
                                                            </Badge>
                                                        ))}
                                                    </Section>
                                                )}
                                            </div>

                                            {/* DETAILS */}
                                            <InfoRow label="Giờ làm việc" value={job.workingHours} />
                                            <InfoRow label="Lợi ích" value={job.benefits} />
                                            <InfoRow label="Phát triển" value={job.careerGrowth} />

                                            {/* REQUIREMENTS */}
                                            <div className="flex flex-wrap gap-3">
                                                {job.genderRequirement &&
                                                    job.genderRequirement !== "Không yêu cầu" && (
                                                        <Badge className="bg-pink-500">
                                                            {job.genderRequirement}
                                                        </Badge>
                                                    )}

                                                <Badge className="bg-green-600 text-white">
                                                    SL: {job.vacancyCount}
                                                </Badge>

                                                {job.educationLevel && (
                                                    <Badge className="bg-indigo-500 text-white">
                                                        {job.educationLevel}
                                                    </Badge>
                                                )}

                                                {job.experienceLevel && (
                                                    <Badge className="bg-purple-500 text-white">
                                                        {job.experienceLevel}
                                                    </Badge>
                                                )}

                                                {job.yearsOfExperienceRequired > 0 && (
                                                    <Badge className="bg-orange-500 text-white">
                                                        {job.yearsOfExperienceRequired} năm kinh nghiệm
                                                    </Badge>
                                                )}

                                            </div>

                                            {/* ADDRESSES */}
                                            {job.detailedAddresses?.length > 0 && (
                                                <div className="space-y-2">
                                                    {job.detailedAddresses.map((addr, i) => (
                                                        <div key={i} className="flex gap-2 text-sm text-muted-foreground">
                                                            <MapPin className="h-4 w-4 shrink-0" />
                                                            <span className="truncate">{addr}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))
                        )}
                    </div>
                </div>
            </div>

            {updateValueJobOpen && <EmployerUpdateValueMyJob onOpenChange={() => setUpdateValueJobOpen(false)} open={updateValueJobOpen} initialData={editValueJob}></EmployerUpdateValueMyJob>}

            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen} >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                        <AlertDialogDescription>
                            Bạn có chắc chắn muốn xóa tin tuyển dụng này? Hành động này không thể hoàn tác.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Xóa
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={statusJobDialogOpen} onOpenChange={setStatusJobDialogOpen}>
                <AlertDialogContent className="max-w-md">
                    <AlertDialogHeader>
                        <AlertDialogTitle>Chọn trạng thái</AlertDialogTitle>
                        <AlertDialogDescription>
                            Vui lòng chọn một trong các trạng thái dưới đây trước khi tiếp tục.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="mt-4 flex flex-col space-y-2">
                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="jobStatus"
                                value="Draft"
                                checked={selectedUpdateStatusJobValue === "Draft"}
                                onChange={(e) => setSelectedUpdateStatusJobValue(e.target.value)}
                            />
                            <span>Draft</span>
                        </label>

                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="jobStatus"
                                value="Active"
                                checked={selectedUpdateStatusJobValue === "Active"}
                                onChange={(e) => setSelectedUpdateStatusJobValue(e.target.value)}
                            />
                            <span>Active</span>
                        </label>

                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="jobStatus"
                                value="Closed"
                                checked={selectedUpdateStatusJobValue === "Closed"}
                                onChange={(e) => setSelectedUpdateStatusJobValue(e.target.value)}
                            />
                            <span>Closed</span>
                        </label>

                        <label className="flex items-center space-x-2">
                            <input
                                type="radio"
                                name="jobStatus"
                                value="Expired"
                                checked={selectedUpdateStatusJobValue === "Expired"}
                                onChange={(e) => setSelectedUpdateStatusJobValue(e.target.value)}
                            />
                            <span>Expired</span>
                        </label>
                    </div>

                    <AlertDialogFooter className="mt-6">
                        <AlertDialogCancel>Hủy</AlertDialogCancel>
                        <AlertDialogAction onClick={handleUpdateStatusJob}>Xác nhận</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Pagination */}
            {jobEmployer.length > 0 && (
                <div className="flex items-center justify-center gap-2">
                    <Button variant="outline" onClick={(e) => {
                        e.preventDefault()
                        setPage((p) => Math.max(1, p - 1))
                        handleSearch()
                    }
                    } disabled={page <= 1}>
                        Trang trước
                    </Button>
                    <span className="text-sm text-muted-foreground">Trang {page}</span>
                    <Button variant="outline" onClick={(e) => {
                        e.preventDefault()
                        setPage((p) => p + 1)
                        handleSearch()
                    }} disabled={paging.totalPages <= page}>
                        Trang sau
                    </Button>
                </div>
            )}

        </div>
    )
}

const MetaItem = ({ icon: Icon, text }) => (
    <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="truncate">{text}</span>
    </div>
)

const Section = ({ title, children }) => (
    <div className="space-y-2">
        <p className="font-medium">{title}</p>
        <div className="flex flex-wrap gap-2">
            {children}
        </div>
    </div>
)

const InfoRow = ({ label, value }) => (
    <div className="flex gap-2 text-sm">
        <span className="font-medium min-w-[110px]">{label}:</span>
        <span className="text-muted-foreground line-clamp-2">
            {value}
        </span>
    </div>
)
