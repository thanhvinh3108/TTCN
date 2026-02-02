import { loginSer } from "../../lib/auth/loginSer";
import { useAuth } from "@/store/auth/authen";
import { notify } from "../../utils/Notify";

export async function loginActionHooks(form) {
  const data = await loginSer(form);

  if (data.status === 1) {
    const { setRole } = useAuth.getState();
    notify.success("Đăng nhập thành công")
    setRole(data.role);
    if (data.role === "Candidate")
      setTimeout(() => { window.location.href = "/candidate" }, 600)
    else if (data.role === "Employer")
      setTimeout(() => { window.location.href = "/employer" }, 600)

    if (data.role === "Admin")
      setTimeout(() => { window.location.href = "/admin" }, 600)
  } else {
    notify.error(data.message);
    return;
  }
}

