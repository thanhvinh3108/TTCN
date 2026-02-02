import { registerCandidate } from "../../lib/auth/registerCandidate";
import { notify } from "@/utils/Notify.jsx";
export default async function registerCandidateHooks(data) {
  const log = await registerCandidate(data);
  console.log(log.message);
  if (log.status === 1) {
    notify.success("Thành công ");
    setTimeout(() => (window.location.href = "/login"), 1000);
  } else {
    notify.error(log.message || "Đăng ký không thành công");
  }
}
