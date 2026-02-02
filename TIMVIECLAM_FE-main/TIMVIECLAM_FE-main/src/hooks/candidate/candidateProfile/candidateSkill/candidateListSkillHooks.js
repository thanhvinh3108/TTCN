import { candidateSkillSer } from "../../../../lib/candidate/CandidateProfile/candidateSkills/candidateSkillSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore";

export async function candidateSkillHooks(data) {
    const res = await candidateSkillSer(data);
    const { setSkills } = candidateProfileStore.getState()
    if (res.status === 1) {
        setSkills(data);
        notify.success("Cập nhật skills thành công!")
    }
    else
        notify.error("Cập nhật danh sách không thành công!")

}