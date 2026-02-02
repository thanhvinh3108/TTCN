import { adminSendAllNotifySer, adminSendRoleNotifySer } from "@/lib/admin/adminSendNotifySer"
import { notify } from "@/utils/Notify";

export async function adminSendAllNotifyHooks(params) {
    const res = await adminSendAllNotifySer(params);
    if (res.status === 1) {
        notify.success("Gửi thông báo thành công")
    }
    else
        notify.error("Gửi thông báo thất bại")
}

export async function adminSendRoleNotifyHooks(role, params) {
    const res = await adminSendRoleNotifySer(role, params);
    if (res.status === 1) {
        notify.success("Gửi thông báo thành công")
    }
    else
        notify.error("Gửi thông báo thất bại")
}