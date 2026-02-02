import { useAuth } from "../../store/auth/authen"
import { employerStore } from "../../store/employer/employProfileStore"

export function logOutHooks() {
    localStorage.removeItem("token");
    localStorage.removeItem("auth-role")
    localStorage.removeItem("user-store")
    localStorage.removeItem("user-store1")
    localStorage.clear();

    const { clearUser } = employerStore.getState();
    const { logout } = useAuth.getState();
    clearUser();
    logout();

}