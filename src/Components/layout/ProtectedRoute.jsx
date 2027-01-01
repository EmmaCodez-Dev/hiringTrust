import {Navigate, Outlet, useLocation} from 'react-router-dom'
import {useAuth} from '../../context/AuthContext.jsx'

const ProtectedRoute = ({role}) => {
    const {user} = useAuth()
    const {pathname} = useLocation()

    // Guest Section
    if (!user) return <Navigate to="/sign-in" replace state={{from: pathname}}/>

    // Wrong Role Section
    if (user.role !== role) return <Navigate to={`/${user.role}`} replace/>

    return <Outlet/>
}

export default ProtectedRoute