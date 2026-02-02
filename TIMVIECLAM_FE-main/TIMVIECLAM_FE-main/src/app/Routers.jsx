import React from 'react';
import { Route, Navigate, Routes } from 'react-router-dom';
import { ToastContainer } from "react-toastify";

import { publicRoutes } from './PublicRouter.jsx';
import { adminRoutes } from './AdminRouter.jsx';
import { candidateRoutes } from './CandidateRouter.jsx';
import { employerRoutes } from './EmployerRouter.jsx';
import NotFoundPage from '@/pages/notfound/NotFoundPage.jsx';

export default function Routers() {
    const allRouters = [
        publicRoutes,
        adminRoutes,
        candidateRoutes,
        employerRoutes,
        { path: "*", element: <NotFoundPage></NotFoundPage> }
    ];

    return (
        <>
            <Routes>
                {allRouters.map((root, index) => (
                    <Route key={index} path={root.path} element={root.element}>
                        {root.children?.map((child, i) => (
                            <Route key={i} {...child} />
                        ))}
                    </Route>
                ))}
            </Routes>
            <ToastContainer />
        </>
    );
}
