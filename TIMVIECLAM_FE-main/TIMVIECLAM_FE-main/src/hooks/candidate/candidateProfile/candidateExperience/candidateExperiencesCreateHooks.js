import { createCandidateExperiencesSer } from "../../../../lib/candidate/CandidateProfile/candidateExperience/CreateCandidateExperiencesSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"
import { getCandidateExperiencesInfoSer } from "../../../../lib/candidate/CandidateProfile/candidateExperience/getCandidateExperiencesInfoSer"

export async function candidateExperiencesCreateHooks(data) {
    const res = await createCandidateExperiencesSer(data);
    if (res.status === 1) {
        const { setExperiences, createExperiences } = candidateProfileStore.getState();
        setExperiences(data);

        // lay lai id
        const res = await getCandidateExperiencesInfoSer();
        if (res.status === 1) {
            createExperiences(res.message)
            notify.success("Cập nhật thành công");
        }
        else
            notify.warning("Lỗi hiển thị")

    }
    else
        notify.error("Cập nhật thất bại");
}