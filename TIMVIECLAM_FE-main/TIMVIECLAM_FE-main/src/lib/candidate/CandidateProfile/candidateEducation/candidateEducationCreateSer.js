import { apiBase } from "../../../base/apiBase";

export async function candidateEducationCreateSer(data) {
    const token=localStorage.getItem("token");
    try {
        await apiBase.post("/candidate/educations",data,{
            headers:{
                Authorization: `Bearer ${token}`
            }
        })

        return {
            status:1
        }

    } catch(err) {
        console.log("loi gi day",err.response?.data)
        return{
            status:0
        }
    }
}