import { create } from "zustand";
import { persist } from "zustand/middleware";

export const defaultQueryApplyEmployParams = {
    Page: 1,
    PageSize: 10,
    Status: "",
    JobPostingID: "",
    SortBy: "AppliedAt",
    SortOrder: "desc"
}


export function buildJobApplyQueryParams(pageNumber, pageSize, findKey, status,oder) {
    return {
        ...defaultQueryApplyEmployParams,
        Page: pageNumber,
        PageSize: pageSize,
        Status: status === "all" ? "" : status,
        JobPostingID: findKey ? findKey.trim() : "",
        SortOrder:oder
    };
}


const employerApplyStore = create(
    persist(
        (set) => ({
            applyJobsEmployer:[],

            loading: false,

            detailedProfile: {},

            statistics: {
                Accepted: 0,
                Interviewed: 0,
                Rejected: 0,
                Reviewing: 0,
                Shortlisted: 0,
                Submitted: 0,
            },

            paging: {
                pageNumber: 1,
                pageSize: 10,
                totalPages: 0,
                totalRecords: 0,
            },

            setLoading: (isLoading) => set(() => ({ loading: isLoading })),

            setPaging: (pageSize, pageNumber, totalPages, totalRecords) => set(() => ({
                paging: {
                    pageNumber: pageNumber,
                    pageSize: pageSize,
                    totalRecords: totalRecords,
                    totalPages: totalPages
                }
            })),

            setStatistics: (Accepted, Interviewed, Rejected, Reviewing, Shortlisted, Submitted) => set(() => ({
                statistics: {
                    Accepted: Accepted,
                    Interviewed: Interviewed,
                    Rejected: Rejected,
                    Reviewing: Reviewing,
                    Shortlisted: Shortlisted,
                    Submitted: Submitted
                }
            })),

            createAppJob: (jobData) => set(() => ({ applyJobsEmployer: jobData })),

            createDetailedProfile: (profile) => set(() => ({ detailedProfile: profile })),

            updateStatusAndNotes: (data) =>
                set((state) => ({
                    detailedProfile: {
                        ...state.detailedProfile,
                        status: data.status,
                        employerNotes: data.employerNotes
                    }
                })),


        }),

        { name: "employer-apply-store", getStorage: () => localStorage }
    )
)

export default employerApplyStore