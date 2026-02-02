import { updateEmployCompanySer } from "../../../lib/employ/EmployerProfile/updateEmployCompanySer";
import { getEmployProfileSer } from "../../../lib/employ/EmployerProfile/getEmployProfileSer"
import { notify } from "../../../utils/Notify";
import { employerStore } from "../../../store/employer/employProfileStore"

export async function employCompanyHooks(data) {
  const res = await updateEmployCompanySer(data);
  const { setUser } = employerStore.getState();

  if (res.status === 1) {
    notify.success("Cập nhật thành công");
    const data = await getEmployProfileSer();
    setUser(data);
  } else {
    notify.error(res.message || "Cập nhật thất bại");
  }
}

export async function employBeginProfileHooks() {
  const { createUser } = employerStore.getState();

  const data = await getEmployProfileSer();
  createUser(data);
}
