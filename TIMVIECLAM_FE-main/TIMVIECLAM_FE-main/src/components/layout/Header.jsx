import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/image.png'
export default function Header() {
  const navigate = useNavigate();


  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <a href="index.html" className="flex items-center">
          <img src={logo} alt="Fita Job" className="h-10 w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav id="nav-guest" className="hidden md:block">
          <ul className="flex space-x-6">
            <li>
              <a
                onClick={() => navigate("/")}
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                Trang Chủ
              </a>
            </li>
            <li>
              <a
                onClick={() => navigate("/job")}
                className="text-gray-700 hover:text-blue-600 transition-colors">
                Việc Làm
              </a>
            </li>
          </ul>
        </nav>

        {/* Notification */}
        <div className="relative hidden md:block">
          <a
            href="candidate-notifications.html"
            id="notification-bell"
            className="relative text-gray-600 hover:text-blue-600 transition-colors"
          >
            <i className="fas fa-bell text-xl"></i>
            <span
              id="unreadCountBadge"
              className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1 hidden"
            >
              0
            </span>
          </a>
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex space-x-4">
          <a
            onClick={() => navigate("/register")}
            className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 flex items-center transition-colors"
          >
            <i className="fas fa-user-plus mr-2"></i> Đăng Ký
          </a>
          <a
            onClick={() => navigate("/login")}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center transition-colors"
          >
            <i className="fas fa-sign-in-alt mr-2"></i> Đăng Nhập
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className="fas fa-bars text-2xl"></i>
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-gray-50 border-t">
          <ul className="flex flex-col space-y-2 p-4">
            <li>
              <a href="index.html" className="text-blue-600 font-semibold hover:text-blue-800">
                Trang Chủ
              </a>
            </li>
            <li>
              <a href="jobs.html" className="text-gray-700 hover:text-blue-600">
                Việc Làm
              </a>
            </li>
            <li>
              <a href="register.html" className="text-gray-700 hover:text-blue-600">
                Đăng Ký
              </a>
            </li>
            <li>
              <a href="login.html" className="text-gray-700 hover:text-blue-600">
                Đăng Nhập
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
