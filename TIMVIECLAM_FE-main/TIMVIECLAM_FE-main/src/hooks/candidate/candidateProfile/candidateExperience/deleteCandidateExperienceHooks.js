import { deleteCandidateExperienceSer } from "../../../../lib/candidate/CandidateProfile/candidateExperience/deleteCandidateExperienceSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"

export async function deleteCandidateExperienceHooks(id) {
    const res = await deleteCandidateExperienceSer(id);
    const { removeExperiences } = candidateProfileStore.getState()
    if (res.status === 1) {
        removeExperiences(id);
        notify.success("Xóa thành công")
    }
    else
        notify.error("Xóa thất bại")
}