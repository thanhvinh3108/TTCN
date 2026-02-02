import { registerEmploySer } from "../../lib/auth/registerEmploySer";
import { notify } from "@/utils/Notify.jsx";

export async function registerEmployHooks(form, file) {
  const log = await registerEmploySer(form, file);
  console.log(log.message);
  if (log.status === 1) {
    notify.success("Thành công ");
    setTimeout(() => (window.location.href = "/login"), 1000);
  } else {
    notify.error(log.message || "Đăng ký không thành công");
  }
}
