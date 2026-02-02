import { apiBase } from "@/lib/base/apiBase";
//import { defaultQueryJobEmployParams } from "@/store/employer/employJobStore";
import useGetJobById from "@/hooks/job/useGetJobById";

export async function testApi() {
    const token = localStorage.getItem("token");

    try {
        // const res = await apiBase.post("/notifications/admin/broadcast",
        //     {
        //         title: "string",
        //         message: "string",
        //         type: "Info"
        //     }, {
        //     //params: defaultQueryJobEmployParams,
        //     headers: {
        //         Authorization: `Bearer ${token}`
        //     }
        // });
        const { data, isError: jobError, isLoading: jobLoading } = useGetJobById(34);
        // const job = data?.data;
        console.log(data)
        // const res = await apiBase.get("/jobs/34", {
        //     //params: defaultQueryJobEmployParams,
        //     headers: {
        //         Authorization: `Bearer ${token}`
        //     }
        // });

        // console.log(res.data.data);

    } catch (err) {
        console.log(err.response?.data)
    }
}