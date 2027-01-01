import {BrowserRouter, Routes} from 'react-router-dom'
import {Toaster} from 'sonner'
import {AuthProvider} from './context/AuthContext.jsx'
import ScrollToTop from './Components/layout/ScrollToTop.jsx'
import publicRoutes from './routes/publicRoutes.jsx'
import developerRoutes from './routes/developerRoutes.jsx'
import employerRoutes from './routes/employerRoutes.jsx'

const App = () => {
    return (
        <div className="font-sans">
            <AuthProvider>
                <BrowserRouter>
                    <ScrollToTop/>
                    {/* Routes Section */}
                    <Routes>
                        {publicRoutes}
                        {developerRoutes}
                        {employerRoutes}
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
            <Toaster richColors/>
        </div>
    )
}

export default App