import EmployerHeader from './Employer.Header.jsx'
import PublicFooter from '../PublicLayout/Public.Footer.jsx'
import { Outlet } from 'react-router-dom'
export default function EmployerLayout() {
    return (
        <>
            <EmployerHeader />
            <Outlet />
            <PublicFooter />
        </>
    )
}
