import React from 'react'
import AdminHeader from '../AdminLayout/Admin.Header.jsx'
import PublicFooter from '../PublicLayout/Public.Footer.jsx'
import { Outlet } from 'react-router-dom'
import { getAllUsersHooks } from '@/hooks/admin/adminUserManagemenHooks.js'
import { useLocation } from 'react-router-dom'


export default function AdminLayout() {
    const location=useLocation();
    if(location.pathname==="/admin")
        getAllUsersHooks()

    
    return (
        <>
            <AdminHeader />
            <Outlet />
            <PublicFooter />
        </>
    )
}
