import PublicHeader from '../PublicLayout/Public.Header.jsx'
import PublicFooter from '../PublicLayout/Public.Footer.jsx'
import { Outlet } from 'react-router-dom'
export default function PublicLayout() {
    return (
        <>
            <PublicHeader />
                <Outlet/>
            <PublicFooter />
        </>
    )
}
