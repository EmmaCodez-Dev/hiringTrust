import {Route} from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout.jsx'
import Home from '../pages/public/Home.jsx'
import FindJobs from '../pages/public/FindJobs.jsx'
import JobDetail from '../pages/public/JobDetail.jsx'
import ForEmployers from '../pages/public/ForEmployers.jsx'
import Pricing from '../pages/public/Pricing.jsx'
import NotFound from '../pages/public/NotFound.jsx'
import SignIn from '../pages/auth/SignIn.jsx'
import SignUp from '../pages/auth/SignUp.jsx'
import ApplyForm from '../pages/developer/ApplyForm.jsx'

// Public Routes Section
const publicRoutes = (
    <Route element={<PublicLayout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/find-jobs" element={<FindJobs/>}/>
        <Route path="/jobs/:id" element={<JobDetail/>}/>
        <Route path="/jobs/:id/apply" element={<ApplyForm/>}/>
        <Route path="/for-employers" element={<ForEmployers/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        <Route path="/sign-in" element={<SignIn/>}/>
        <Route path="/sign-up" element={<SignUp/>}/>
        <Route path="*" element={<NotFound/>}/>
    </Route>
)

export default publicRoutes