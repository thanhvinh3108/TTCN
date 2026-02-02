import React from 'react'
import DynamicHeader from './DynamicHeader'
import { Outlet } from 'react-router-dom'
import PublicFooter from './PublicLayout/Public.Footer'

export default function RootLayout() {
    return (
        <div>
            <DynamicHeader />
            <main>
                <Outlet/>
            </main>
            <PublicFooter></PublicFooter>
        </div>
    )
}
