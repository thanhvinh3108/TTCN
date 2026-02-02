import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <>
           <div className="flex flex-col min-h-screen">
                <Header />
                <main className="grow">
                   <Outlet />
                </main>
                <Footer />
            </div>
        </>
    )
}
