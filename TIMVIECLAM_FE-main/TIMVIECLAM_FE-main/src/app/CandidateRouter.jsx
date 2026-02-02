import ProtectedRoute from "./ProtectedRouter";

import CandidateLayout from "../layouts/CandidateLayout/Candidate.Layout"
import Candidate_applications from "../pages/candidate/candidateApplications/Candidate_Applications_Page";
import Candidate_Notifications_Page from "../pages/candidate/candidateNotifications/Candidate_Notifications_Page";
import CandidateProfilePage from "../pages/candidate/candidateProfile/CandidateProfile_Page"
import JobDetailsPage from "@/pages/job/JobDetailsPage";
import ApplyJobPage from "@/pages/job/ApplyJobPage";
import SaveJobPage from "@/pages/candidate/save_job/SaveJobPage";
import HomePage from "@/pages/home/HomePage";

export const candidateRoutes = {
  path: "/candidate",
  element: (
    <ProtectedRoute roles={["Candidate"]}>
      <CandidateLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <HomePage /> },
    { path: "apply-job", element: <ApplyJobPage /> },
    { path: "save-jobs", element: <SaveJobPage /> },
    { path: "applications-jobs", element: <Candidate_applications /> },
    { path: "notifycations", element: <Candidate_Notifications_Page /> },
    { path: "profile", element: <CandidateProfilePage /> },
  ],
};