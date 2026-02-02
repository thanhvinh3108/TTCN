import { apiBase } from "../base/apiBase";

const token = localStorage.getItem("token")

export async function updateAvatarSer(formData) {
    try {
        await apiBase.put("profile/avatar", formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        });

        return { status: 1 };
    } catch (err) {
        console.error(err);
        return { status: 0 };
    }
}
export async function updateProfileSer(formData) {
    try {
        await apiBase.put("profile", formData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return { status: 1 };
    } catch (err) {
        console.error(err);
        return { status: 0 };
    }
}

export async function updatePassWordSer(formData) {
    try {
        await apiBase.put("/profile/change-password", formData, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return { status: 1 };
    } catch (err) {
        console.error(err);
        return { status: 0 };
    }
}
