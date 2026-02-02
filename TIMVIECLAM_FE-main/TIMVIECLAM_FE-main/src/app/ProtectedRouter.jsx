
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/store/auth/authen";


export default function ProtectedRoute({ roles, children }) {
    const { role } = useAuth();

    if (!roles.includes(role)) {
        return <Navigate to="/login" replace />;
    }
    
    return children ? children :<Outlet></Outlet>; 
}
