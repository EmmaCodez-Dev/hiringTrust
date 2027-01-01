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
import ApplyForm from './pages/developer/ApplyForm.jsx'

import ProtectedRoute from './Components/layout/ProtectedRoute.jsx'
import EmployerDashboard from './pages/employer/Dashboard.jsx'
import Jobs from './pages/employer/Jobs.jsx'
import PostJob from './pages/employer/PostJob.jsx'
import Applicants from './pages/employer/Applicants.jsx'
import CompanyProfile from './pages/employer/CompanyProfile.jsx'
import Premium from './pages/employer/Premium.jsx'

const App = () => {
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
                            <Route path="/jobs/:id/apply" element={<ApplyForm/>}/>
                            <Route path="*" element={<NotFound/>}/>

                        </Route>


                        {/* Developer Routes */}
                        <Route element={<ProtectedRoute role="developer"/>}>
                            <Route path="/developer" element={<DashboardLayout/>}>
                                <Route index element={<Dashboard/>}/>
                                <Route path="find-jobs" element={<FindJobs/>}/>
                                <Route path="applications" element={<Applications/>}/>
                                <Route path="interviews" element={<Interviews/>}/>
                                <Route path="messages" element={<Messages/>}/>
                                <Route path="notifications" element={<Notifications/>}/>
                                <Route path="profile" element={<Profile/>}/>
                                <Route path="settings" element={<Settings/>}/>
                                <Route path="find-jobs/:id" element={<JobDetail/>}/>
                                <Route path="find-jobs/:id/apply" element={<ApplyForm/>}/>
                            </Route>
                        </Route>



                        {/* Employer Routes */}
                        <Route element={<ProtectedRoute role="employer"/>}>
                            <Route path="/employer" element={<DashboardLayout/>}>
                                <Route index element={<EmployerDashboard/>}/>
                                <Route path="jobs" element={<Jobs/>}/>
                                <Route path="post-job" element={<PostJob/>}/>
                                <Route path="applicants" element={<Applicants/>}/>
                                <Route path="interviews" element={<Interviews/>}/>
                                <Route path="messages" element={<Messages/>}/>
                                <Route path="notifications" element={<Notifications/>}/>
                                <Route path="profile" element={<CompanyProfile/>}/>
                                <Route path="premium" element={<Premium/>}/>
                                <Route path="settings" element={<Settings/>}/>
                            </Route>
                        </Route>

                    </Routes>
                </BrowserRouter>
            </AuthProvider>
            <Toaster richColors/>
        </div>
    )
}

export default App