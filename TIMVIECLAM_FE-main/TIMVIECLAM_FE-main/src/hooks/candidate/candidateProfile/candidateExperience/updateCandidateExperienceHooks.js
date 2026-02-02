import { updateCandidateExperienceSer } from "../../../../lib/candidate/CandidateProfile/candidateExperience/updateCandidateExperienceSer";
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"


export async function updateCandidateExperienceHooks(id, data) {
    const res = await updateCandidateExperienceSer(id, data);
    const { updateExperiences } = candidateProfileStore.getState()
    if (res.status === 1) {
        updateExperiences(id, data);
        notify.success("Thay đổi thành công")
    }
    else
        notify.error("Thay đổi thất bại")
}