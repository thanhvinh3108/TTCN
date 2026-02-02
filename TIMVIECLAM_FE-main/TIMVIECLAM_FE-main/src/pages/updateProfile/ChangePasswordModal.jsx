import { useState } from "react";
import { updatePassWordHooks } from "@/hooks/updateProfile/UpdateProfileHooks";

const ChangePasswordModal = ({ open, onClose }) => {
    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        if (form.newPassword !== form.confirmPassword) {
            setError("Mật khẩu xác nhận không khớp");
            return;
        }

        setError("");
        setLoading(true);

        await updatePassWordHooks(form)

        onClose(true);
        setLoading(false);
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <form
                onSubmit={handleSubmit}
                className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            >
                {/* ❌ Close */}
                <button
                    type="button"
                    onClick={() => onClose(false)}
                    className="absolute right-3 top-3 rounded p-1 text-gray-500 hover:bg-gray-100"
                >
                    ✕
                </button>

                <h3 className="mb-4 text-lg font-semibold">Đổi mật khẩu</h3>

                {error && (
                    <div className="mb-3 rounded bg-red-100 px-3 py-2 text-sm text-red-600">
                        {error}
                    </div>
                )}

                <input
                    type="password"
                    name="currentPassword"
                    placeholder="Mật khẩu hiện tại"
                    value={form.currentPassword}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <input
                    type="password"
                    name="newPassword"
                    placeholder="Mật khẩu mới"
                    value={form.newPassword}
                    onChange={handleChange}
                    className="mb-3 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Xác nhận mật khẩu mới"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="mb-4 w-full rounded border px-3 py-2 focus:outline-none focus:ring"
                />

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
                        {loading ? "Đang đổi..." : "Đổi mật khẩu"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ChangePasswordModal;
