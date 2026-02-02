import useGetJobById from "@/hooks/job/useGetJobById";
import useJobsRelated from "@/hooks/job/useJobsRelated";
import { useNavigate, useParams } from "react-router-dom";
import useCompanyByJob from "@/hooks/job/useCompanyByJobId";
import Loading from "@/utils/Loading";
import Error from "@/utils/Error";
import RelatedJobsSmall from "@/components/job/RelatedJob";
import useCheckApplication from "@/hooks/candidate/application/useCheckApplicationJobId";
import useAddSaveJob from "@/hooks/job/useAddSaveJob";
import useCheckSaveJob from "@/hooks/job/useCheckSaveJob";
import { useAuth } from "@/store/auth/authen";
import { useEffect } from "react";
import { getApplicationInter } from "@/lib/candidate/CandidateProfile/candidateSkills/candidateSkillSer";

// Hàm format tiền tệ
const formatCurrency = (val) => {
    if (!val) return "0";
    return new Intl.NumberFormat('en-US').format(val);
};

// Hàm format ngày tháng
const formatDate = (dateString) => {
    if (!dateString) return "Không xác định";
    return new Date(dateString).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
};

export default function JobDetailsPage() {
    // role
    const role = useAuth((state) => state.role);
    const isCandidate = role === "Candidate";

    const navigate = useNavigate();
    const { jobId } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const res = await getApplicationInter(jobId);
            console.log(res.data);
        };
        fetchData();
    }, [jobId]);


    // API lấy chi tiết job
    const { data, isError: jobError, isLoading: jobLoading } = useGetJobById(jobId);
    const job = data?.data?.data;
    //console.log(job)
    // API lấy việc làm liên quan
    const { data: jobsRelated, isError: jobsRelatedError, isLoading: jobsRelatedLoading } = useJobsRelated({ jobId, count: 5 });

    // API lấy thông tin công ty
    const { data: company, isError: companyError, isLoading: companyLoading } = useCompanyByJob(jobId);
    // Dựa vào JSON bạn cung cấp: data -> data -> object
    const companyData = company?.data;
    ///console.log(companyData)


    const { data: jobsCheck } = useCheckApplication(jobId);
    const checkJobs = jobsCheck?.data;

    // check job 
    function handleClickApply() {
        navigate("/candidate/apply-job",
            {
                state: { jobId: jobId }
            }
        )
    }

    // save job
    const { mutateAsync: SaveJob } = useAddSaveJob();

    // check job 
    const { data: checkJob } = useCheckSaveJob(jobId);
    const checkSaveJob = checkJob?.data;

    // Xử lý lỗi/loading ở cấp độ trang
    if (jobLoading || companyLoading || jobsRelatedLoading) return <Loading />;
    if (jobError || companyError || jobsRelatedError) {
        return <Error />;
    }

    // Nếu không có job
    if (!job) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center p-8 bg-white shadow rounded-lg">
                    <p className="text-red-500 text-lg font-semibold mb-2">Không tìm thấy dữ liệu công việc.</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                        Quay lại
                    </button>
                </div>
            </div>
        );
    }

    const isJobClosed = job.status === "Closed" || job.status === "Expired";

    return (
        <div className="bg-gray-50 min-h-screen py-10">
            <div className="max-w-6xl mx-auto px-4">

                {/* === HEADER SECTION === */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                                {job.jobTitle}
                            </h1>
                            <p className="text-lg text-blue-600 font-medium mt-1">
                                {job.companyName}
                            </p>
                            <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                                <span className="flex items-center">
                                    <i className="fas fa-map-marker-alt mr-2 text-gray-400"></i> {job.location}
                                </span>
                                <span className="flex items-center">
                                    <i className="fas fa-clock mr-2 text-gray-400"></i> {job.workingHours}
                                </span>
                                <span className="flex items-center">
                                    <i className="fas fa-briefcase mr-2 text-gray-400"></i> {job.jobType}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${job.status === 'Active'
                                ? 'bg-green-50 text-green-700 border-green-200'
                                : 'bg-red-50 text-red-700 border-red-200'
                                }`}>
                                {job.status === 'Active' ? 'Đang tuyển' : job.status}
                            </span>
                            {isCandidate &&
                                <>
                                    <button
                                        onClick={() => handleClickApply()}
                                        disabled={isJobClosed || checkJobs || !isCandidate}
                                        className={`px-6 py-2.5 rounded shadow-sm font-medium transition-colors ${(isJobClosed || checkJobs)
                                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                            : "bg-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                    >
                                        {checkJobs ? "Đã ứng tuyển" : (isJobClosed ? "Đã hết hạn" : "Ứng tuyển ngay")}
                                    </button>
                                    <button
                                        onClick={() => SaveJob(jobId)}
                                        disabled={checkSaveJob}
                                        className={`px-6 py-2.5 rounded shadow-sm font-medium transition-colors ${(checkSaveJob)
                                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                            : "bg-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                    >
                                        {checkSaveJob ? "Đã lưu công việc" : "Lưu công việc"}
                                    </button>
                                </>
                            }

                        </div>
                    </div>
                </div>

                {/* === MAIN LAYOUT GRID === */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* === LEFT COLUMN (2/3): MAIN CONTENT === */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Job Details */}
                        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                            <h3 className="text-lg font-bold border-l-4 border-blue-500 pl-3 mb-6 text-gray-800">
                                Thông tin chi tiết
                            </h3>

                            <div className="mb-6">
                                <h4 className="font-semibold text-gray-800 mb-2">Mô tả công việc</h4>
                                <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                    {job.jobDescription}
                                </p>
                            </div>

                            <div className="mb-6">
                                <h4 className="font-semibold text-gray-800 mb-2">Yêu cầu ứng viên</h4>
                                <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                    {job.requirements}
                                </p>
                            </div>

                            <div className="mb-6">
                                <h4 className="font-semibold text-gray-800 mb-2">Quyền lợi</h4>
                                <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                    {job.benefits}
                                </p>
                            </div>

                            {job.requiredSkills?.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="font-semibold text-gray-800 mb-3">Kỹ năng chuyên môn</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {job.requiredSkills.map((skill, index) => (
                                            <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded border border-blue-100">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {job.tags?.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-gray-800 mb-3">Từ khóa</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {job.tags.map((tag, index) => (
                                            <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Address */}
                        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                            <h3 className="text-lg font-bold border-l-4 border-blue-500 pl-3 mb-4 text-gray-800">
                                Địa điểm làm việc
                            </h3>
                            <ul className="list-disc list-inside text-gray-600">
                                {job.detailedAddresses?.map((addr, idx) => (
                                    <li key={idx} className="mb-1">{addr}</li>
                                ))}
                            </ul>
                        </div>

                        {/* === COMPANY INFO SECTION (MỚI) === */}
                        {companyData && !companyLoading && (
                            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                                <h3 className="text-lg font-bold border-l-4 border-blue-500 pl-3 mb-6 text-gray-800">
                                    Thông tin công ty
                                </h3>

                                <div className="flex flex-col sm:flex-row gap-5 mb-6">
                                    {/* Logo */}
                                    <div className="w-20 h-20 flex-shrink-0 border rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                        {companyData.companyLogo ? (
                                            <img
                                                src={companyData.companyLogo}
                                                alt={companyData.companyName}
                                                className="w-full h-full object-contain"
                                            />
                                        ) : (
                                            <i className="fas fa-building text-3xl text-gray-300"></i>
                                        )}
                                    </div>

                                    {/* Company basic info */}
                                    <div className="flex-1">
                                        <h4 className="text-xl font-bold text-gray-800 mb-1">{companyData.companyName}</h4>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`px-2 py-0.5 rounded text-xs border ${companyData.verificationStatus === 'Verified'
                                                ? 'bg-blue-50 text-blue-600 border-blue-200'
                                                : 'bg-gray-100 text-gray-500 border-gray-200'
                                                }`}>
                                                {companyData.verificationStatus === 'Verified' ? 'Đã xác thực' : 'Chờ xác thực'}
                                            </span>
                                            {companyData.activeJobPostings > 0 && (
                                                <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded border border-green-200">
                                                    Đang tuyển {companyData.activeJobPostings} vị trí
                                                </span>
                                            )}
                                        </div>
                                        {companyData.companyWebsite && (
                                            <a
                                                href={companyData.companyWebsite}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center transition-colors"
                                            >
                                                <i className="fas fa-globe mr-1.5"></i> Website công ty
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Company Description */}
                                <div className="mb-6 bg-gray-50 p-4 rounded-lg">
                                    <h5 className="text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Giới thiệu</h5>
                                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                                        {companyData.companyDescription || "Chưa có mô tả công ty."}
                                    </p>
                                </div>

                                {/* Contact Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-gray-500 mb-1">Địa chỉ trụ sở:</p>
                                        <p className="font-medium text-gray-800 flex items-start">
                                            <i className="fas fa-map-pin mt-1 mr-2 text-blue-500"></i>
                                            {companyData.companyAddress || "Chưa cập nhật"}
                                        </p>
                                    </div>

                                    {(companyData.contactPerson || companyData.contactPhone || companyData.contactEmail) && (
                                        <div>
                                            <p className="text-gray-500 mb-1">Thông tin liên hệ:</p>
                                            <div className="space-y-1">
                                                {companyData.contactPerson && (
                                                    <p className="font-medium text-gray-800 flex items-center">
                                                        <i className="fas fa-user mr-2 text-blue-500 w-4 text-center"></i>
                                                        {companyData.contactPerson}
                                                    </p>
                                                )}
                                                {companyData.contactPhone && (
                                                    <p className="font-medium text-gray-800 flex items-center">
                                                        <i className="fas fa-phone mr-2 text-blue-500 w-4 text-center"></i>
                                                        {companyData.contactPhone}
                                                    </p>
                                                )}
                                                {companyData.contactEmail && (
                                                    <p className="font-medium text-gray-800 flex items-center">
                                                        <i className="fas fa-envelope mr-2 text-blue-500 w-4 text-center"></i>
                                                        {companyData.contactEmail}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        {/* === END COMPANY INFO SECTION === */}

                    </div>

                    {/* === RIGHT COLUMN (1/3): SUMMARY & RELATED JOBS === */}
                    <div className="md:col-span-1">

                        {/* 1. Summary Box */}
                        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-5">Tổng quan</h3>

                            <div className="space-y-5">
                                <div className="flex items-start">
                                    <div className="w-10 pt-1 text-blue-600 text-lg text-center"><i className="fas fa-money-bill-wave"></i></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold">Mức lương</p>
                                        <p className="font-bold text-gray-800">
                                            {formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}
                                            <span className="text-sm font-normal text-gray-500 ml-1">{job.salaryType}</span>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="w-10 pt-1 text-blue-600 text-lg text-center"><i className="fas fa-users"></i></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold">Số lượng</p>
                                        <p className="font-semibold text-gray-800">{job.vacancyCount} người</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="w-10 pt-1 text-blue-600 text-lg text-center"><i className="fas fa-layer-group"></i></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold">Cấp bậc</p>
                                        <p className="font-semibold text-gray-800">{job.experienceLevel}</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="w-10 pt-1 text-blue-600 text-lg text-center"><i className="fas fa-briefcase"></i></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold">Kinh nghiệm</p>
                                        <p className="font-semibold text-gray-800">
                                            {job.yearsOfExperienceRequired > 0
                                                ? `${job.yearsOfExperienceRequired} năm`
                                                : "Không yêu cầu"}
                                        </p>
                                    </div>
                                </div>

                                <hr className="border-gray-100" />

                                <div className="flex items-start">
                                    <div className="w-10 pt-1 text-red-500 text-lg text-center"><i className="far fa-calendar-alt"></i></div>
                                    <div>
                                        <p className="text-xs text-gray-400 uppercase font-semibold">Hạn nộp</p>
                                        <p className="font-bold text-red-600">{formatDate(job.applicationDeadline)}</p>
                                    </div>
                                </div>
                            </div>

                            {job.careerGrowth && (
                                <div className="mt-6 p-3 bg-blue-50 rounded border border-blue-100">
                                    <p className="font-bold text-blue-800 text-xs mb-1 uppercase">
                                        <i className="fas fa-chart-line mr-1"></i> Cơ hội thăng tiến
                                    </p>
                                    <p className="text-sm text-blue-700">{job.careerGrowth}</p>
                                </div>
                            )}
                        </div>

                        {/* 2. RELATED JOBS */}
                        <RelatedJobsSmall
                            jobs={jobsRelated?.data}
                            isLoading={jobsRelatedLoading}
                            isError={jobsRelatedError}
                        />

                    </div>
                </div>
            </div>
        </div>
    );
}