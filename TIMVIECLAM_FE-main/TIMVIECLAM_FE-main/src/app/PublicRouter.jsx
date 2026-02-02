import Login from "../pages/auth/LoginPage";
import Register_Candidate_Page from "../pages/auth/Register_Candidate_Page";
import Register_Employer from "../pages/auth/Register_Employyer";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import JobDetailsPage from "@/pages/job/JobDetailsPage";
import RootLayout from "@/layouts/RootLayout";
import HomePage from "@/pages/home/HomePage";

export const publicRoutes = {
  path: "/",
  element: <RootLayout />,
  children: [
    { index: true, element: <HomePage /> },
    { path: "login", element: <Login /> },
    { path: "detail-job/:jobId", element: <JobDetailsPage /> },
    { path: "register", element: <RegisterPage /> },
    { path: "forgot-password", element: <ForgotPasswordPage /> },
    { path: "reset-password", element: <ResetPasswordPage /> },
    { path: "register-candidate", element: <Register_Candidate_Page /> },
    { path: "register-employer", element: <Register_Employer /> },
  ],
};