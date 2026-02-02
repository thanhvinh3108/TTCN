import { apiBase } from "@/lib/base/apiAnhDz";

export const notifycationService = {

  getNotifications: async (params) => {
    const response = await apiBase.get("/notifications",
      { params: { page: params.page, pageSize: params.pageSize, isRead: params.isRead, type: params.type, sortBy: params.sortBy, sortOrder: params.sortOrder, }, });
    return response.data;
  },

  getNotificationById: async (id) => {
    const response = await apiBase.get(`/notifications/${id}`);
    return response.data;
  },


  updateNotifyRead: async (id) => {
    const response = await apiBase.get(`/notifications/${id}/read`);
    return response.data;
  },


  updateNotifyReadAll: async () => {
    const response = await apiBase.get(`/notifications/read-all`);
    return response.data;
  },


  readMultipleNotifications: async (ids) => {
    const res = await apiBase.patch("/notifications/read-multiple", ids);
    return res.data;
  },


  deleteNotifyById: async (id) => {
    const res = await apiBase.delete(`/notifications/${id}`);
    return res.data;
  },

  deleteNotifyByRead: async () => {
    const res = await apiBase.delete(`/notifications/read`);
    return res.data;
  },

  deleteNotifyByAll: async () => {
    const res = await apiBase.delete(`/notifications`);
    return res.data;
  }








};

export default notifycationService;
