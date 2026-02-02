import { deleteEducationSer } from "../../../../lib/candidate/CandidateProfile/candidateEducation/deleteEducationSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"

export async function deleteEducationHooks(id) {
    const res = await deleteEducationSer(id);
    const { removeEducation } = candidateProfileStore.getState()
    if (res.status === 1) {
        removeEducation(id);
        notify.success("Xóa thành công")
    }
    else
        notify.error("Xóa thất bại")
}