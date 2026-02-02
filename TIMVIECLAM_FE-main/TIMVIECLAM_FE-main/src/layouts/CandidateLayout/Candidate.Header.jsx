import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { UserCircle, Bell, LogOut, Menu } from 'lucide-react'; // npm install lucide-react
import { candidateProfileHooks } from "../../hooks/candidate/candidateProfile/candidateSkill/candidateProfileHooks";
import logo from "../../assets/image.png";
import { logOutHooks } from "../../hooks/auth/LogUotHooks"

export default function CandidateHeader() {
  const navigate = useNavigate();
  // State quản lý hiển thị thông báo
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false);

  const handelClickProfile = async () => {
    candidateProfileHooks();
  };

  // const handleLogout = (e) => {
  //   e.preventDefault();
  //   // Xử lý logout ở đây (clear token, redirect...)
  //   console.log("Logout clicked");
  //   // navigate("/login");
  // };


  const handleLogOut = () => {
    logOutHooks()
    setIsMenuOpen(false)
  }

  // Class cho NavLink để xử lý active state
  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${isActive
      ? 'text-blue-600'
      : 'text-gray-600 hover:text-blue-600'
    }`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* LEFT: Logo */}
          <div className="shrink-0 flex items-center cursor-pointer" onClick={() => navigate('/')}>
            <img
              src={logo}
              alt="Fita Job"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* CENTER: Navigation (Desktop) */}
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/" className={navLinkClass}>
              Trang Chủ
            </NavLink>
            <NavLink to="/candidate/applications-jobs" className={navLinkClass}>
              Hồ sơ ứng tuyển
            </NavLink>
            <NavLink to="/candidate/save-jobs" className={navLinkClass}>
              Công việc đã lưu
            </NavLink>
            <NavLink to="/candidate/notifycations" className={navLinkClass}>
              Thông báo
            </NavLink>
          </nav>

          {/* RIGHT: Actions */}
          <div className="flex items-center gap-5">

            {/* Notification Bell */}
            <div className="relative">



            </div>

            {/* Separator */}
            <div className="h-6 w-px bg-gray-200 hidden md:block"></div>

            {/* User Actions */}
            <div className="flex items-center gap-3">
              <Link
                to="/candidate/profile"
                onClick={handelClickProfile}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
              >
                <UserCircle className="w-5 h-5 text-gray-500" />
                <span className="hidden sm:inline">Hồ sơ</span>
              </Link>

              <button
                onClick={handleLogOut}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition hover:shadow-md"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Đăng xuất</span>
                <span className="lg:hidden">Thoát</span>
              </button>
            </div>

            {/* Mobile Menu Button (Optional placeholder) */}
            <div className="md:hidden">
              <button className="text-gray-500 hover:text-gray-700">
                <Menu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}