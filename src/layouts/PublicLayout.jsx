import {Outlet} from 'react-router-dom'
import Header from '../Components/layout/Header.jsx'
import Footer from '../Components/layout/Footer.jsx'

const PublicLayout = () => {
    return (
        <>
            {/* Header Section */}
            <Header/>

            {/* Page Section */}
            <Outlet/>

            {/* Footer Section */}
            <Footer/>
        </>
    )
}

export default PublicLayout