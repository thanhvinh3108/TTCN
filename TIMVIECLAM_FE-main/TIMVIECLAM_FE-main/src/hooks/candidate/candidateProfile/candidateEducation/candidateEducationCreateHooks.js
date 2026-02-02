import { candidateEducationCreateSer } from "../../../../lib/candidate/CandidateProfile/candidateEducation/candidateEducationCreateSer"
import { notify } from "../../../../utils/Notify"
import { candidateProfileStore } from "../../../../store/candidate/candidateProfileStore"
import { candidateEducationInfoSer } from "../../../../lib/candidate/CandidateProfile/candidateEducation/candidateEducationInfoSer"

export async function candidateEducationCreateHooks(data) {
    const res = await candidateEducationCreateSer(data);
    if (res.status === 1) {
        const { setEducation, createEducation } = candidateProfileStore.getState();
        setEducation(data);

        // lay lai id
        const res = await candidateEducationInfoSer();
        if (res.status === 1) {
            createEducation(res.message)
            notify.success("Cập nhật thành công");
        }
        else
            notify.warning("Lỗi hiển thị")

    }
    else
        notify.error("Cập nhật thất bại");
}