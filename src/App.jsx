import Lenis from 'lenis'
import {useEffect} from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import {Toaster} from 'sonner'
import {AuthProvider} from './context/AuthContext.jsx'
import ScrollToTop from './Components/layout/ScrollToTop.jsx'
import PublicLayout from './layouts/PublicLayout.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import Home from './pages/public/Home.jsx'
import FindJobs from './pages/public/FindJobs.jsx'
import JobDetail from './pages/public/JobDetail.jsx'
import ForEmployers from './pages/public/ForEmployers.jsx'
import Pricing from './pages/public/Pricing.jsx'
import NotFound from './pages/public/NotFound.jsx'
import SignIn from './pages/auth/SignIn.jsx'
import SignUp from './pages/auth/SignUp.jsx'
import Dashboard from './pages/developer/Dashboard.jsx'
import Applications from './pages/developer/Applications.jsx'
import Profile from './pages/developer/Profile.jsx'
import Interviews from './pages/shared/Interviews.jsx'
import Messages from './pages/shared/Messages.jsx'
import Notifications from './pages/shared/Notifications.jsx'
import Settings from './pages/shared/Settings.jsx'

const App = () => {
    // Smooth Scroll Section
    useEffect(() => {
        const lenis = new Lenis({duration: 1.2, smoothWheel: true, touchMultiplier: 2})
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
        <div className="font-sans">
            <AuthProvider>
                <BrowserRouter>
                    <ScrollToTop/>
                    <Routes>
                        {/* Public Routes */}
                        <Route element={<PublicLayout/>}>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/find-jobs" element={<FindJobs/>}/>
                            <Route path="/jobs/:id" element={<JobDetail/>}/>
                            <Route path="/for-employers" element={<ForEmployers/>}/>
                            <Route path="/pricing" element={<Pricing/>}/>
                            <Route path="/sign-in" element={<SignIn/>}/>
                            <Route path="/sign-up" element={<SignUp/>}/>
                            <Route path="*" element={<NotFound/>}/>
                        </Route>

                        {/* Developer Routes */}
                        <Route path="/developer" element={<DashboardLayout/>}>
                            <Route index element={<Dashboard/>}/>
                            <Route path="find-jobs" element={<FindJobs/>}/>
                            <Route path="applications" element={<Applications/>}/>
                            <Route path="interviews" element={<Interviews/>}/>
                            <Route path="messages" element={<Messages/>}/>
                            <Route path="notifications" element={<Notifications/>}/>
                            <Route path="profile" element={<Profile/>}/>
                            <Route path="settings" element={<Settings/>}/>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
            <Toaster richColors/>
        </div>
    )
}

export default App