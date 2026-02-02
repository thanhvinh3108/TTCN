import { useEffect, useState } from "react";
import { updateProfileHooks } from "@/hooks/updateProfile/UpdateProfileHooks";

const UpdateProfileModal = ({ open, onClose, profile }) => {
    const [form, setForm] = useState({
        fullName: "",
        address: "",
        phone: "",
        dateOfBirth: "",
        gender: "male",
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && profile) {
            setForm({
                fullName: profile.fullName || "",
                address: profile.address || "",
                phone: profile.phone || "",
                dateOfBirth: profile.dateOfBirth
                    ? profile.dateOfBirth.slice(0, 10)
                    : "",
                gender: profile.gender || "male",
            });
        }
    }, [open, profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        await updateProfileHooks(form)
        setLoading(false);
        onClose()
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <form
                onSubmit={handleSubmit}
                className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            >
                {/* ❌ Close button */}
                <button
                    type="button"
                    onClick={() => onClose(false)}
                    className="absolute right-3 top-3 rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                    aria-label="Close"
                >
                    ✕
                </button>

                <h3 className="mb-4 text-lg font-semibold">Cập nhật hồ sơ</h3>

                <input
                    name="fullName"
                    placeholder="Họ và tên"
                    value={form.fullName}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <input
                    name="address"
                    placeholder="Địa chỉ"
                    value={form.address}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <input
                    name="phone"
                    placeholder="Số điện thoại"
                    value={form.phone}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <input
                    type="date"
                    name="dateOfBirth"
                    value={form.dateOfBirth}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="mb-4 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                >
                    <option value="male">Nam</option>
                    <option value="female">Nữ</option>
                    <option value="other">Khác</option>
                </select>

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => onClose(false)}
                        className="rounded px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Đang lưu..." : "Lưu"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateProfileModal;
