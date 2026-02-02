import { updateAvatarSer, updateProfileSer, updatePassWordSer } from "@/lib/updateProfile/updateProfileSer";
import { candidateProfileHooks } from "../candidate/candidateProfile/candidateSkill/candidateProfileHooks";
import { notify } from "@/utils/Notify";
import { employBeginProfileHooks } from "../employ/employProfile/updateEmployCompanyHooks";

export async function updateCandidateAvatarHooks(avatar) {
    const res = await updateAvatarSer(avatar);
    if (res.status === 1) {
        await candidateProfileHooks();
        await employBeginProfileHooks();
        notify.success("Cập nhật thành công")
    }
    else
        notify.error("Cập nhật thất bại");
}

export async function updateProfileHooks(data) {
    const res = await updateProfileSer(data);
    if (res.status === 1) {
        await candidateProfileHooks();
        await employBeginProfileHooks();
        notify.success("Cập nhật thành công")
    }
    else
        notify.error("Cập nhật thất bại");
}

export async function updatePassWordHooks(data) {
    const res = await updatePassWordSer(data);
    if (res.status === 1) {
        notify.success("Cập nhật thành công")
    }
    else
        notify.error("Cập nhật thất bại");
}
