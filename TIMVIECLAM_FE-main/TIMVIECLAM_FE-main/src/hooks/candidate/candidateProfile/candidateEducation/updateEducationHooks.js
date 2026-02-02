import { updateEducationSer } from "../../../../lib/candidate/CandidateProfile/candidateEducation/updateEducationSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"

export async function updateEducationHooks(id, data) {
    const res = await updateEducationSer(id, data);
    const { updateEducation } = candidateProfileStore.getState()
    if (res.status === 1) {
        updateEducation(id, data);
        notify.success("Thay đổi thành công")
    }
    else
        notify.error("Thay đổi thất bại")
}