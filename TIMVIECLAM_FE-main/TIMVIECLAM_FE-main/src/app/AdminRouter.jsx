import AdminLayout from '@/layouts/AdminLayout/Admin.Layout.jsx'
import Admin_Job_Page from '../pages/admin/adminNotify/Admin_Notifications_Page';
import AdminUserPage from '../pages/admin/adminUser/AdminUser_Page';
import ProtectedRoute from "./ProtectedRouter";

export const adminRoutes = {
  path: "/admin",
  element: (
    <ProtectedRoute roles={["Admin"]}>
      <AdminLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <AdminUserPage /> },
    { path: "notifications", element: <Admin_Job_Page /> },
  ],
};