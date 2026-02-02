import { apiBase } from "../base/apiBase";

export async function registerEmploySer(form, file) {
  const formData = new FormData();

  Object.keys(form).forEach((key) => {
    formData.append(key, form[key] || "");
  });

  if (file) formData.append("BusinessLicenseFile", file);

  try {
    const res = await apiBase.post("/auth/register/employer", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return {
      status: 1,
      message: res.data.message,
    };
  } catch (error) {
    return {
      status: 0,
      message: error.response?.data.message,
    };
  }
}
