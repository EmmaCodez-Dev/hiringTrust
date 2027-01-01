import {Route} from 'react-router-dom'
import ProtectedRoute from '../Components/layout/ProtectedRoute.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import EmployerDashboard from '../pages/employer/Dashboard.jsx'
import Jobs from '../pages/employer/Jobs.jsx'
import PostJob from '../pages/employer/PostJob.jsx'
import Applicants from '../pages/employer/Applicants.jsx'
import CompanyProfile from '../pages/employer/CompanyProfile.jsx'
import Premium from '../pages/employer/Premium.jsx'
import Interviews from '../pages/shared/Interviews.jsx'
import Messages from '../pages/shared/Messages.jsx'
import Notifications from '../pages/shared/Notifications.jsx'
import Settings from '../pages/shared/Settings.jsx'

// Employer Routes Section
const employerRoutes = (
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
)

export default employerRoutes