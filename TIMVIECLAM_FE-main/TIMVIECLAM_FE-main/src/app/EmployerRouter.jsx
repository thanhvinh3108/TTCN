import ProtectedRoute from "./ProtectedRouter";

import EmployerLayout from "../layouts/EmployerLayout/Employer.Layout"
import EmployerApplicationsPage from "@/pages/employer/employerApplications/EmployerApplicationsPage";
import EmployerMyJobPage from "../pages/employer/employerPost/EmployerMyJobPage";
import EmployerProfileCompanyPage from "../pages/employer/employerProfile/EmployerProfileCompany_Page";
import Candidate_Notifications_Page from "@/pages/candidate/candidateNotifications/Candidate_Notifications_Page";
export const employerRoutes = {
  path: "/employer",
  element: (
    <ProtectedRoute roles={["Employer"]}>
      <EmployerLayout/>
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <EmployerMyJobPage /> },
    { path: "applications", element: <EmployerApplicationsPage /> },
    { path: "profile", element: <EmployerProfileCompanyPage /> },
    { path: "notifications", element: <Candidate_Notifications_Page /> },
    { path: "post", element: <EmployerMyJobPage /> },
  ],
};