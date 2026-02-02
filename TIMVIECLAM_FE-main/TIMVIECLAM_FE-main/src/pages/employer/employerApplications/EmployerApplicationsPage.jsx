import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import {
  FileText,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
} from "lucide-react"

import employerApplyStore from "@/store/employer/employerApplyStore"

import ApplicationDetailModal from "./ApplicationDetailModal"
import {
  getEmployerApplicationsDetailedProfileHooks,
  findEmployerJobApplyHooks,
} from "@/hooks/employ/employApply/employApplyJobsHooks"
import ScheduleInterviewModal from "./ScheduleInterviewModal"

export default function EmployerApplicationsPage() {
  const applications = employerApplyStore((state) => state.applyJobsEmployer) || []
  const statistics = employerApplyStore((state) => state.statistics)
  
  const [statisticsState, setStaticsState] = useState({
    Accepted: 0,
    Interviewed: 0,
    Rejected: 0,
    Reviewing: 0,
    Shortlisted: 0,
    Submitted: 0,
  })

  const paging = employerApplyStore((state) => state.paging)

  useEffect(() => {
    const newStatisticsState = {
      Accepted: 0,
      Interviewed: 0,
      Rejected: 0,
      Reviewing: 0,
      Shortlisted: 0,
      Submitted: 0,
    };

    applications.forEach((app) => {
      const status = app.status;
      if (newStatisticsState[status] !== undefined) {
        newStatisticsState[status]++;
      }
    });

    setStaticsState(newStatisticsState);
  }, [applications]);


  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [timeApply, setTimeApply] = useState("desc")
  const [jobFilter, setJobFilter] = useState("all")
  const [page, setPage] = useState(paging.pageNumber || 1)

  const [openModalInterView, setOpenModalInterView] = useState(false)
  const [selectId, setSelectId] = useState("")
  const [selectName, setSelectName] = useState("")

  const pageSize = 10

  const handleViewDetail = async (applicationID) => {
    setIsDialogOpen(true)
    await getEmployerApplicationsDetailedProfileHooks(applicationID)
  }

  const handleSearch = async () => {
    await findEmployerJobApplyHooks(page, pageSize, "", statusFilter, timeApply)
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    handleSearch()
  }, [page, statusFilter, timeApply])

  // Filter applications by search query (job ID or job title) and job filter on frontend
  const filteredApplications = applications.filter((app) => {
    // Filter by job dropdown
    const jobMatch = jobFilter === "all" || app.jobID?.toString() === jobFilter
    
    // Filter by search query (job ID or job title)
    const searchLower = searchQuery.toLowerCase().trim()
    const searchMatch = 
      searchQuery === "" ||
      app.jobID?.toString().includes(searchQuery) ||
      app.jobTitle?.toLowerCase().includes(searchLower)
    
    return jobMatch && searchMatch
  })

  // Get unique jobs from applications
  const uniqueJobs = Array.from(
    new Map(
      applications.map(app => [app.jobID, { jobID: app.jobID, jobTitle: app.jobTitle }])
    ).values()
  ).sort((a, b) => a.jobTitle.localeCompare(b.jobTitle))

  const getStatusColor = (status) => {
    const colors = {
      Submitted: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      Reviewing: "bg-amber-500/10 text-amber-600 border-amber-500/20",
      Shortlisted: "bg-purple-500/10 text-purple-600 border-purple-500/20",
      Interviewed: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
      Accepted: "bg-green-500/10 text-green-600 border-green-500/20",
      Rejected: "bg-red-500/10 text-red-600 border-red-500/20",
    }
    return colors[status] || "bg-gray-500/10 text-gray-600 border-gray-500/20"
  }

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Quản lý hồ sơ ứng tuyển</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Theo dõi và quản lý các đơn ứng tuyển của ứng viên
          </p>
        </div>

        {/* StatisticsState */}
        {statisticsState && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[{
              label: "Mới gửi",
              value: statisticsState.Submitted,
              icon: FileText,
            }, {
              label: "Đang xem",
              value: statisticsState.Reviewing,
              icon: Clock,
            }, {
              label: "Lọt vòng sơ tuyển",
              value: statisticsState.Shortlisted,
              icon: Users,
            }, {
              label: "Phỏng vấn",
              value: statisticsState.Interviewed,
              icon: MessageSquare,
            }, {
              label: "Chấp nhận",
              value: statisticsState.Accepted,
              icon: CheckCircle,
            }, {
              label: "Từ chối",
              value: statisticsState.Rejected,
              icon: XCircle,
            }].map((item, i) => (
              <Card key={i} className="hover:shadow-md transition">
                <CardHeader className="pb-1">
                  <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <item.icon className="h-4 w-4" /> {item.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-xl sm:text-2xl font-bold">{item.value || 0}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Filters */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Tìm kiếm theo ID công việc hoặc tiêu đề công việc..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Select value={jobFilter} onValueChange={setJobFilter}>
                <SelectTrigger className="w-full sm:w-[240px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Chọn công việc" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả công việc</SelectItem>
                  {uniqueJobs.map((job) => (
                    <SelectItem key={job.jobID} value={job.jobID?.toString()}>
                      {job.jobTitle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={timeApply} onValueChange={setTimeApply}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Mới nhất</SelectItem>
                  <SelectItem value="asc">Cũ nhất</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[220px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="Submitted">Mới gửi</SelectItem>
                  <SelectItem value="Reviewing">Đang xem xét</SelectItem>
                  <SelectItem value="Shortlisted">Lọt vòng</SelectItem>
                  <SelectItem value="Interviewed">Đã phỏng vấn</SelectItem>
                  <SelectItem value="Accepted">Đã chấp nhận</SelectItem>
                  <SelectItem value="Rejected">Từ chối</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          {/* List */}
          <CardContent className="space-y-3">
            {filteredApplications.length === 0 ? (
              <div className="py-10 text-center text-muted-foreground">
                {searchQuery || jobFilter !== "all" 
                  ? "Không tìm thấy hồ sơ phù hợp với bộ lọc"
                  : "Không tìm thấy hồ sơ nào"
                }
              </div>
            ) : (
              filteredApplications.map((app) => (
                <div
                  key={app.applicationID}
                  className="rounded-xl border p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between hover:shadow-sm transition"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{app.candidateName}</h3>
                      <Badge variant="outline" className={getStatusColor(app.status)}>
                        {app.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{app.jobTitle}</p>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{app.candidateEmail}</span>
                      <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{app.candidatePhone}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatDate(app.appliedAt)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                    {(app.status === "Reviewing" || app.status === "Shortlisted") && (
                      <Button
                        onClick={(e) => {
                          e.preventDefault()
                          setOpenModalInterView(true)
                          setSelectId(app.applicationID)
                          setSelectName(app.candidateName)
                        }}
                      >
                        Thêm lịch hẹn
                      </Button>
                    )}



                    <Button size="sm" variant="outline" onClick={() => handleViewDetail(app.applicationID)}>
                      Xem chi tiết
                    </Button>
                    {app.cvFilePath && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(`https://localhost:3412${app.cvFilePath}`, "_blank")}
                      >
                        <FileText className="h-4 w-4 mr-1" /> CV
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {filteredApplications.length > 0 && (
          <div className="flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Trang trước
            </Button>
            <span className="text-sm text-muted-foreground">
              Trang {page} • Hiển thị {filteredApplications.length} hồ sơ
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={paging.totalPages <= page}
              onClick={() => setPage((p) => p + 1)}
            >
              Trang sau
            </Button>
          </div>
        )}
      </div>

      <ApplicationDetailModal isOpen={isDialogOpen} onClose={() => setIsDialogOpen(false)} />
      <ScheduleInterviewModal open={openModalInterView} onClose={() => setOpenModalInterView(false)} applicationId={selectId} name={selectName} state={1}/>
    </div>
  )
}
