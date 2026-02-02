import { candidateProfileSkillsSer } from "../../../../lib/candidate/CandidateProfile/candidateSkills/candidateProfileSkillsSer";
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore";

export async function candidateProfileHooks() {
    const res = await candidateProfileSkillsSer();
    if (res.status === 1) {
        const { CreateUser } = candidateProfileStore.getState()
        CreateUser(res.message)
    }
}