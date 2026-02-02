import { useState } from "react"
import { NavLink, useNavigate, useLocation } from "react-router-dom"
import { Bell, Menu, X, Building, LogOut } from "lucide-react"

import { employerStore } from "@/store/employer/employProfileStore"
import { getEmployProfileSer } from "@/lib/employ/EmployerProfile/getEmployProfileSer"
import { verificationSer } from "@/lib/employ/EmployerProfile/verification-statusSer"
import { logOutHooks } from "@/hooks/auth/LogUotHooks"
import { getEmployBeforeJobPostHooks } from "@/hooks/employ/employerPost/getEmployBeforeJobPostHooks"
import { employerApplicationsAllJobsHooks } from "@/hooks/employ/employApply/employApplyJobsHooks"

import logo from "@/assets/image.png"

export default function EmployerHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const setEmployer = employerStore((s) => s.setUser)

  const pathname = location.pathname

  // ================= HANDLERS =================
  const handleOpenProfile = async () => {
    const data = await getEmployProfileSer()
    await verificationSer()

    if (data) {
      setEmployer(data)
      navigate("/employer/profile")
    }
    setOpen(false)
  }

  const handleLogout = () => {
    logOutHooks()
    setOpen(false)
  }

  const handlePatternClick = async (type) => {
    if (type === 4) await getEmployBeforeJobPostHooks()
    if (type === 5) await employerApplicationsAllJobsHooks()
  }

  // ================= NAV CONFIG =================
  const navLinks = [
    { to: "/", label: "Trang Chủ", typeofSt: 1 },
    { to: "/employer/post", label: "Post", typeofSt: 4 },
    { to: "/employer/notifications", label: "Thông báo", typeofSt: 5 },
    { to: "/employer/applications", label: "Ứng tuyển", typeofSt: 6 }
  ]

  const navClass = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition
     ${pathname === path
      ? "text-blue-600 bg-blue-50"
      : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
    }`

  // ================= RENDER =================
  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* ===== TOP BAR ===== */}
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logo} alt="Fita Job" className="h-8 sm:h-9" />
          </NavLink>

          {/* ===== DESKTOP NAV ===== */}
          <nav className="hidden md:flex items-center gap-3">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => handlePatternClick(l.type)}
                className={navClass(l.to)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* ===== DESKTOP ACTIONS ===== */}
          <div className="hidden md:flex items-center gap-2">


            {/* Profile */}
            <button
              onClick={handleOpenProfile}
              className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition"
            >
              <Building className="w-4 h-4" />
              <span className="hidden lg:block">Hồ sơ CT</span>
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden lg:block">Đăng xuất</span>
            </button>
          </div>

          {/* ===== MOBILE BUTTONS ===== */}
          <div className="md:hidden flex items-center gap-2">
            <NavLink
              to="/employer/notifications"
              className="p-2 rounded-md hover:bg-gray-100"
            >
              <Bell className="w-5 h-5" />
            </NavLink>

            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* ===== MOBILE MENU ===== */}
        {open && (
          <div className="md:hidden border-t py-4 space-y-4">

            {/* Links */}
            <nav className="space-y-2">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => {
                    handlePatternClick(l.type)
                    setOpen(false)
                  }}
                  className={`block ${navClass(l.to)}`}
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* Actions */}
            <div className="pt-3 border-t space-y-2">
              <button
                onClick={handleOpenProfile}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                <Building className="w-5 h-5" />
                Hồ sơ công ty
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <LogOut className="w-5 h-5" />
                Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
