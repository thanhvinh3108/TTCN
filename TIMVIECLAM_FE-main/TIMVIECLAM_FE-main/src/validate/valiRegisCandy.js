export const valiRegisCandy = (form) => {
  if (!form.fullName.trim()) return "Vui lòng nhập họ và tên!";
  if (!form.email.includes("@")) return "Email không hợp lệ!";
  if (form.password.length < 8) return "Mật khẩu phải tối thiểu 8 ký tự!";
  if (!/^\d{9,11}$/.test(form.phoneNumber)) return "Số điện thoại không hợp lệ!";

  return null;
};
