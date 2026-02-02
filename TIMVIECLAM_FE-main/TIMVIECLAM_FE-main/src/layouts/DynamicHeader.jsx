import React from 'react'
import { useAuth } from '@/store/auth/authen'
import PublicHeader from './PublicLayout/Public.Header';
import AdminHeader from './AdminLayout/Admin.Header';
import EmployerHeader from './EmployerLayout/Employer.Header';
import CandidateHeader from './CandidateLayout/Candidate.Header';

export default function DynamicHeader() {
    const { user } = useAuth();

    if (!user) return <PublicHeader />

    switch (user.role) {
        case "Admin":
            return <AdminHeader />;

        case "Candidate":
            return <CandidateHeader />;

        case "Employer":
            return <EmployerHeader />;

        default:
            return <PublicHeader />;
    }
}
