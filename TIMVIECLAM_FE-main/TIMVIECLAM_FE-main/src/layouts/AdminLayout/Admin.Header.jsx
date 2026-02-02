import { NavLink } from "react-router-dom";
import { LogOut, Users, Bell } from "lucide-react";
import { logOutHooks } from "@/hooks/auth/LogUotHooks";
import fitalogo from "@/assets/image.png";

export default function AdminHeader() {
  const handleLogout = () => {
    logOutHooks();
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md transition
     ${isActive
      ? "bg-blue-50 text-blue-600 font-semibold"
      : "text-gray-600 hover:text-blue-600 hover:bg-gray-100"
    }`;

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <NavLink to="/admin" className="flex items-center gap-2">
          <img src={fitalogo} alt="Fita Job" className="h-9" />
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-1 md:gap-3">
          <NavLink to="/admin" end className={navClass}>
            <Users className="w-4 h-4" />
            <span className="hidden md:block">Người dùng</span>
          </NavLink>

          <NavLink to="/admin/notifications" className={navClass}>
            <Bell className="w-4 h-4" />
            <span className="hidden md:block">Thông báo</span>
          </NavLink>
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:block">Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}
