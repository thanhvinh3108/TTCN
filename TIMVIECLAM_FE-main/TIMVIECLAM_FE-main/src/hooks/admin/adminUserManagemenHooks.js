import {
  getAllUsersSer,
  deleteUserSer,
  updateUserSer,
  updateStatusUserSer
} from "@/lib/admin/adminUserManagementSer";
import AdminUserStore from "@/store/admin/adminUserStore";
import { notify } from "@/utils/Notify";

export async function getAllUsersHooks() {
  try {
    const res = await getAllUsersSer();

    if (! res || res.isSuccess !== true) {
      notify. error(res?. message || "Không thể lấy danh sách người dùng");
      return false;
    }

    const { createUser } = AdminUserStore.getState();
    createUser(res.data);
    
    return true;
  } catch (error) {
    console.error("getAllUsersHooks error:", error);
    notify.error("Đã xảy ra lỗi khi tải danh sách người dùng");
    return false;
  }
}

export async function deleteUserHooks(id, data = {}) {
  try {
    const res = await deleteUserSer(id, data);

    if (res?. isSuccess) {
      notify.success(res. message || "Xóa người dùng thành công");
      await getAllUsersHooks(); 
      return true;
    } else {
      notify.error(res?. message || "Xóa người dùng thất bại");
      return false;
    }
  } catch (error) {
    console.error("deleteUserHooks error:", error);
    notify.error("Đã xảy ra lỗi khi xóa người dùng");
    return false;
  }
}


export async function updateUserHooks(id, data) {
  try {
    const res = await updateUserSer(id, data);

    if (res?.isSuccess) {
      notify.success(res.message || "Cập nhật thông tin thành công");
      await getAllUsersHooks(); 
      return true;
    } else {
      notify.error(res?.message || "Cập nhật thông tin thất bại");
      return false;
    }
  } catch (error) {
    console.error("updateUserHooks error:", error);
    notify.error("Đã xảy ra lỗi khi cập nhật người dùng");
    return false;
  }
}

export async function updateStatusUserHooks(id, data) {
  try {
    const res = await updateStatusUserSer(id, data);

    if (res?.isSuccess) {
      notify.success(res.message || "Cập nhật trạng thái thành công");
      await getAllUsersHooks(); 
      return true;
    } else {
      notify. error(res?.message || "Cập nhật trạng thái thất bại");
      return false;
    }
  } catch (error) {
    console.error("updateStatusUserHooks error:", error);
    notify.error("Đã xảy ra lỗi khi cập nhật trạng thái người dùng");
    return false;
  }
}   