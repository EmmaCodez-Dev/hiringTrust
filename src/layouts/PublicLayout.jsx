import {useEffect} from 'react'
import {Outlet} from 'react-router-dom'
import Lenis from 'lenis'
import Header from '../Components/layout/Header.jsx'
import Footer from '../Components/layout/Footer.jsx'

const PublicLayout = () => {
    // Smooth Scroll Section
    useEffect(() => {
        const lenis = new Lenis({duration: 0.2})
        window.lenis = lenis
        let frame

        const raf = (time) => {
            lenis.raf(time)
            frame = requestAnimationFrame(raf)
        }
        frame = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(frame)
            lenis.destroy()
            window.lenis = null
        }
    }, [])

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