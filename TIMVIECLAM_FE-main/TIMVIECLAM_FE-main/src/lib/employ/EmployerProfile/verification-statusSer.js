import { apiBase } from "../../base/apiBase";
import { employerStore } from "../../../store/employer/employProfileStore"

export async function verificationSer() {
    try {
        const token = localStorage.getItem("token")
        const res = await apiBase.get("/employer/verification-status", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        const b = res.data;
        const { setUser } = employerStore.getState();
        setUser(b.data);
    } catch {
        return null;
    }
}