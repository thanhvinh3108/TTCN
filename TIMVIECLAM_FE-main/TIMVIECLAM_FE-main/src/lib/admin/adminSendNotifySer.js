import { apiBase } from "../base/apiBase";

const token = localStorage.getItem("token");

export async function adminSendAllNotifySer(payload) {
    try {
        await apiBase.post("/notifications/admin/broadcast", payload, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}

export async function adminSendRoleNotifySer(role, payload) {
    try {
        await apiBase.post(`/notifications/admin/role/${role}`, payload, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return { status: 1 }
    } catch {
        return { status: 0 }
    }
}