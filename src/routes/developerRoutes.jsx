import {Route} from 'react-router-dom'
import ProtectedRoute from '../Components/layout/ProtectedRoute.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import Dashboard from '../pages/developer/Dashboard.jsx'
import FindJobs from '../pages/public/FindJobs.jsx'
import JobDetail from '../pages/public/JobDetail.jsx'
import ApplyForm from '../pages/developer/ApplyForm.jsx'
import ApplicationSent from '../pages/developer/ApplicationSent.jsx'
import Applications from '../pages/developer/Applications.jsx'
import Profile from '../pages/developer/Profile.jsx'
import Interviews from '../pages/shared/Interviews.jsx'
import Messages from '../pages/shared/Messages.jsx'
import Notifications from '../pages/shared/Notifications.jsx'
import Settings from '../pages/shared/Settings.jsx'
import ApplicationView from "../pages/developer/ApplicationView.jsx";

// Developer Routes Section
const developerRoutes = (
    <Route element={<ProtectedRoute role="developer"/>}>
        <Route path="/developer" element={<DashboardLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path="find-jobs" element={<FindJobs/>}/>
            <Route path="find-jobs/:id" element={<JobDetail/>}/>
            <Route path="find-jobs/:id/apply" element={<ApplyForm/>}/>
            <Route path="find-jobs/:id/sent" element={<ApplicationSent/>}/>
            <Route path={'applications/:id/view'} element={<ApplicationView/>}/>
            <Route path="applications" element={<Applications/>}/>
            <Route path="interviews" element={<Interviews/>}/>
            <Route path="messages" element={<Messages/>}/>
            <Route path="notifications" element={<Notifications/>}/>
            <Route path="profile" element={<Profile/>}/>
            <Route path="settings" element={<Settings/>}/>

        </Route>
    </Route>
)

export default developerRoutes