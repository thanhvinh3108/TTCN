import { employPdfSer } from "../../../lib/employ/EmployerProfile/employPdfSer"
import { getEmployProfileSer } from "../../../lib/employ/EmployerProfile/getEmployProfileSer"
import { notify } from "../../../utils/Notify";
import { employerStore } from "../../../store/employer/employProfileStore"

export async function employPdfHooks(file) {
    const res = await employPdfSer(file);
    const { setUser } = employerStore.getState();

    if (res.status === 1) {
        notify.success("Cập nhật thành công");
        const data = await getEmployProfileSer();
        setUser(data);
    } else {
        notify.error(res.message || "Cập nhật thất bại");
    }
}