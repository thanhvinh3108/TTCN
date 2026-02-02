import { create } from "zustand"
import { persist } from "zustand/middleware"

const defaultQueryJobEmployParams = {
    Page: 1,
    PageSize: 10,
    SearchTerm: "",
    JobType: "",
    Location: "",
    Industry: "",
    ExperienceLevel: "",
    SalaryMin: 0,
    Status: "",
    SortBy: "CreatedAt",
    SortOrder: "DESC",
}

export function buildJobQueryParams(pageNumber, pageSize, findKey, status) {
    return {
        ...defaultQueryJobEmployParams,
        Page: pageNumber,
        PageSize: pageSize,
        SearchTerm: findKey ? findKey.trim() : "",
        Status: status === "all" ? "" : status
    };  
}

const employJobStore = create(
    persist(
        (set) => ({

            jobEmployer: [],
            paging: {
                pageNumber: 1,
                pageSize: 10,
                totalPages: 0,
                totalRecords: 0,
            },

            setPaging: (pageSize, pageNumber, totalPages, totalRecords) => set(() => ({
                paging: {
                    pageNumber: pageNumber,
                    pageSize: pageSize,
                    totalRecords: totalRecords,
                    totalPages: totalPages
                }
            })),

            createJobEmployer: (jobData) => set(() => ({ jobEmployer: jobData })),

            setJobEmployer: (newJobs) =>
                set((state) => {
                    const jobMap = new Map();

                    state.jobEmployer.forEach(job => jobMap.set(job.jobPostingID, job));

                    newJobs.forEach(job => jobMap.set(job.jobPostingID, job));

                    return { jobEmployer: Array.from(jobMap.values()) };
                }),

            deleteJobEmployer: (idJob) =>
                set((state) => ({
                    jobEmployer: state.jobEmployer.filter(job => job.jobPostingID !== idJob)
                })),

            updateStatus: (idJob, statusJob) =>
                set((state) => ({
                    jobEmployer: state.jobEmployer.map((job) =>
                        job.jobPostingID === idJob ? { ...job, status: statusJob } : job
                    ),
                })),

            updateValuesJob: (idJob, values) =>
                set((state) => ({
                    jobEmployer: state.jobEmployer.map((job) =>
                        job.jobPostingID === idJob
                            ? { ...job, ...values }
                            : job
                    ),
                })),


        }),

        { name: "employer-job-store", getStorage: () => localStorage }
    )
)

export default employJobStore
export { defaultQueryJobEmployParams }
