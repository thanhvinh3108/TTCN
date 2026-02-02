import React from 'react'
import CandidateHeader from './Candidate.Header.jsx'
import PublicFooter from '../PublicLayout/Public.Footer.jsx'
import { Outlet } from 'react-router-dom'
export default function CandidateLayout() {
    return (
        <>
            <CandidateHeader />
                <Outlet/>
            <PublicFooter />
        </>
    )
}
