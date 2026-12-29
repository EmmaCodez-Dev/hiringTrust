import Lenis from 'lenis'
import {useEffect} from 'react'
import Header from "./Components/layout/Header.jsx";
import Home from "./layouts/pages/public/Home.jsx";
import FindJobs from "./layouts/pages/public/FindJobs.jsx";
import JobDetail from './layouts/pages/public/JobDetail.jsx'
import ForEmployers from "./layouts/pages/public/ForEmployers.jsx";
import Pricing from "./layouts/pages/public/Pricing.jsx";
import SignIn from "./layouts/pages/auth/SignIn.jsx";
import SignUp from "./layouts/pages/auth/SignUp.jsx";

import NotFound from "./layouts/pages/public/NotFound.jsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Toaster} from "sonner";
import Footer from "./Components/layout/Footer.jsx";
import ScrollToTop from "./Components/layout/ScrollToTop.jsx";

const App = () => {
    useEffect(() => {
        // initialize Lenis on the specific wrapper/content so fixed header stays outside transformed element
        const wrapper = document.querySelector(".lenis-wrapper");
        const content = document.querySelector(".lenis-content");
        const lenis = new Lenis({
            wrapper: wrapper || undefined, content: content || undefined, duration: 1.2, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 2,
        });

        window.lenis = lenis

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy()
            window.lenis = null
        }
    }, []);
    return (<>
        <div className={'font-sans'}>

            <BrowserRouter>
                <ScrollToTop/>
                <Header/>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/find-jobs" element={<FindJobs/>}/>
                    <Route path="/for-employers" element={<ForEmployers/>}/>
                    <Route path='/pricing' element={<Pricing/>}/>
                    <Route path='/sign-in' element={<SignIn/>}/>
                    <Route path='/sign-up' element={<SignUp/>}/>
                    <Route path="/jobs/:id" element={<JobDetail/>}/>
                    <Route path={"*"} element={<NotFound/>}/>
                </Routes>
                <Footer/>
            </BrowserRouter>

        </div>
        <Toaster/>
    </>);
};

export default App;