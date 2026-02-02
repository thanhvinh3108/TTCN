import { UserPlus, LogIn, Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/store/auth/authen";
import EmployerHeader from "../EmployerLayout/Employer.Header";
import CandidateHeader from "../CandidateLayout/Candidate.Header";
import logo from "@/assets/image.png";

export default function PublicHeader() {
  const { role } = useAuth.getState();
  const [open, setOpen] = useState(false);

  // ===== Redirect theo role =====
  if (role === "Employer") return <EmployerHeader />;
  if (role === "Candidate") return <CandidateHeader />;

  const navClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md font-medium transition
     ${isActive
      ? "text-blue-600 bg-blue-50"
      : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
    }`;

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <img src={logo} alt="Fita Job" className="h-9" />
          <span className="hidden md:block font-bold text-lg text-gray-800">
            Fita Job
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4">
          <NavLink to="/" end className={navClass}>
            Trang chủ
          </NavLink>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink
            to="/register"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-md
               ${isActive
                ? "bg-gray-200 text-gray-500 pointer-events-none"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`
            }
          >
            <UserPlus className="w-4 h-4" />
            Đăng ký
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded-md text-white
               ${isActive
                ? "bg-blue-400 pointer-events-none"
                : "bg-blue-600 hover:bg-blue-700"
              }`
            }
          >
            <LogIn className="w-4 h-4" />
            Đăng nhập
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded hover:bg-gray-100"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* ===== Mobile Menu ===== */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="px-4 py-3 space-y-2">
            <NavLink
              to="/"
              end
              className={navClass}
              onClick={() => setOpen(false)}
            >
              Trang chủ
            </NavLink>

            <NavLink
              to="/register"
              className={navClass}
              onClick={() => setOpen(false)}
            >
              Đăng ký
            </NavLink>

            <NavLink
              to="/login"
              className={navClass}
              onClick={() => setOpen(false)}
            >
              Đăng nhập
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
