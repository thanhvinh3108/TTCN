import { apiBase } from "@/lib/base/apiAnhDz";

export const jobService = {
    async getJobs(params) {
        const res = await apiBase.get("/jobs", {
            params: params,
        });
        return res;
    },
    getJobById: async (jobId) => await apiBase.get(`/jobs/${jobId}`),
    applyJob: async ({ jobId, coverLetter, cvFile }) => {
        const formData = new FormData();
        formData.append("JobPostingID", jobId);
        formData.append("CoverLetter", coverLetter || "");
        formData.append("CVFile", cvFile);

        return await apiBase.post("/applications", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    },

    getMyApplications: async (params) => {
        const res = await apiBase.get("/applications/my-applications", {
            params: {
                Page: params.Page || 1,
                PageSize: params.PageSize || 10,
                Status: params.Status || "",
                JobPostingID: params.JobPostingID || "",
                SortBy: params.SortBy || "CreatedAt",
                SortOrder: params.SortOrder || "desc",
            },
        });

        return res.data;
    },

    getJobsRelative: async (jobId, count = 5) => {
        const res = await apiBase.get(`/jobs/${jobId}/related`, {
            params: {
                count: count,
            },
        });
        return res.data;
    },

    getCompanyByJobId: async (jobId) => {
        const res = await apiBase.get(`/jobs/${jobId}/company`);
        return res.data;
    },

    getJobsByTag: async (tagName, params) => {
        const res = await apiBase.get(`/jobs/tag/${tagName}`, {
            params: {
                Page: params.Page,
                PageSize: params.PageSize,
                SearchTerm: params.SearchTerm,
                JobType: params.JobType,
                Location: params.Location,
                Industry: params.Industry,
                ExperienceLevel: params.ExperienceLevel,
                SalaryMin: params.SalaryMin,
                Status: params.Status,
                SortBy: params.SortBy,
                SortOrder: params.SortOrder,
            },
        });

        return res;
    },

    deleteApplication: async (id) => {
        const res = await apiBase.delete(`/applications/${id}`);
        return res.data;
    },

    checkApplication: async (jobId) => {
        const res = await apiBase.get(`/applications/check/${jobId}`);
        return res.data;
    },

    getSavedJobs: async (params) => {
        const res = await apiBase.get("/saved-jobs", {
            params: {
                Page: params.Page,
                PageSize: params.PageSize,
                SearchTerm: params.SearchTerm,
                JobType: params.JobType,
                Location: params.Location,
                Industry: params.Industry,
                ExperienceLevel: params.ExperienceLevel,
                SalaryMin: params.SalaryMin,
                Status: params.Status,
                SortBy: params.SortBy,
                SortOrder: params.SortOrder,
            },
        });

        return res.data;
    },

    saveJob: async (jobId) => {
        const res = await apiBase.post(`/saved-jobs/${jobId}`);
        return res.data;
    },

    checkSaveJob: async (jobId) => {
        const res = await apiBase.get(`/saved-jobs/check/${jobId}`);
        return res.data;
    },


    deleteSaveJob: async (jobId) => {
        const res = await apiBase.delete(`/saved-jobs/${jobId}`);
        return res.data;
    },

    forgotPassword: async (email) => {
        const response = await apiBase.post("/auth/forgot-password", {
            email: email,
        });
        return response.data;
    },

    resetPassword: async ({ email, otp, newPassword }) => {
        const res = await apiBase.post("/auth/reset-password", {
            email: email,
            otp: otp,
            newPassword: newPassword
        });
        return res.data;
    }

}

export default jobService;
