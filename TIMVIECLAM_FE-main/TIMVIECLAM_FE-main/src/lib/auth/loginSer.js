import {apiBase} from "../base/apiBase"
import {getRoleFromAccessToken} from "@/logic/getRole"

export async function loginSer(form){
    try {
        const res=await apiBase.post("/auth/login",form);
        localStorage.setItem("token",res.data.token);
        const role=getRoleFromAccessToken(res.data.token);
        return{
            status:1,
            role:role
        }
    } catch (error) {
        return{
            status:0,
            message:error.response?.data.message
        }
    }
}