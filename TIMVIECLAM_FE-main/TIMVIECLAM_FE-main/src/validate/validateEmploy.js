export function validateEmploy(form, file) {
  if (!form.FullName.trim()) return "Họ và tên là bắt buộc.";
  if (!form.Email || !/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(form.Email))
    return "Email không hợp lệ.";
  if (!form.Password || form.Password.length < 8)
    return "Mật khẩu tối thiểu 8 ký tự.";
  if (!form.Phone || !/^\+?\d{8,15}$/.test(form.Phone.replace(/[\s-]/g, "")))
    return "Số điện thoại không hợp lệ.";
  if (!form.DateOfBirth) return "Ngày sinh là bắt buộc.";
  if (!["male", "female", "other"].includes(form.Gender))
    return "Giới tính không hợp lệ.";
  if (!form.CompanyName.trim()) return "Tên công ty là bắt buộc.";
  if (!file) return "Giấy phép kinh doanh là bắt buộc.";
  if (form.CompanyWebsite && !/^https?:\/\/\S+\.\S+/.test(form.CompanyWebsite))
    return "Website không hợp lệ.";
  if (form.ContactEmail && !/^[\w.-]+@[\w.-]+\.\w{2,}$/.test(form.ContactEmail))
    return "Email liên hệ không hợp lệ.";
  if (form.ContactPhone && !/^\+?\d{8,15}$/.test(form.ContactPhone.replace(/[\s-]/g, "")))
    return "Số điện thoại liên hệ không hợp lệ.";

  return null; 
}
