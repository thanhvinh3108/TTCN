import { Link } from "react-router-dom";
import { useAuth } from "../store/authen";

export default function Header() {
  const role = useAuth((state) => state.role);

  if (role === "Admin") {
    return (
      <nav>
        <Link to="/">Trang Chủ</Link>
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/users">QL Người dùng</Link>
        <Link to="/admin/jobs">QL Tin tuyển</Link>
      </nav>
    );
  }

  if (role === "Candidate") {
    return (
      <nav>
        <Link to="/">Trang Chủ</Link>
        <Link to="/candidate">Dashboard</Link>
        <Link to="/candidate/applications">Applications</Link>
        <Link to="/candidate/notifications">Notifications</Link>
        <Link to="/candidate/profile">Profile</Link>
      </nav>
    );
  }

  if (role === "Employer") {
    return (
      <nav>
        <Link to="/">Trang Chủ</Link>
        <Link to="/employer">Dashboard</Link>
        <Link to="/employer/post">Post Job</Link>
        <Link to="/employer/applications">Applications</Link>
        <Link to="/employer/notifications">Notifications</Link>
        <Link to="/employer/profile">Profile</Link>
      </nav>
    );
  }

  return (
    <nav>
      <Link to="/">Trang Chủ</Link>
      <Link to="/job">Việc Làm</Link>
      <Link to="/login">Đăng nhập</Link>
      <Link to="/register">Đăng ký</Link>
    </nav>
  );
}
