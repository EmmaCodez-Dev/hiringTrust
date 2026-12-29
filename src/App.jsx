import Lenis from 'lenis'
import {useEffect} from 'react'
import Header from "./Components/layout/Header.jsx";
import Home from "./pages/public/Home.jsx";
import FindJobs from "./pages/public/FindJobs.jsx";
import ForEmployers from "./pages/public/ForEmployers.jsx";
import Pricing from "./pages/public/Pricing.jsx";
import SignIn from "./pages/auth/SignIn.jsx";
import SignUp from "./pages/auth/SignUp.jsx";

import NotFound from "./pages/public/NotFound.jsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {Toaster} from "sonner";

const App = () => {
    useEffect(() => {
        // initialize Lenis on the specific wrapper/content so fixed header stays outside transformed element
        const wrapper = document.querySelector(".lenis-wrapper");
        const content = document.querySelector(".lenis-content");
        const lenis = new Lenis({
            wrapper: wrapper || undefined,
            content: content || undefined,
            duration: 1.2,
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => lenis.destroy();
    }, []);
    return (<>
        <div className={'font-sans'}>

            <BrowserRouter>
                <Header/>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/findJobs" element={<FindJobs/>}/>
                    <Route path="/forEmployers" element={<ForEmployers/>}/>
                    <Route path='/pricing' element={<Pricing/>}/>
                    <Route path='/signIn' element={<SignIn/>}/>
                    <Route path='/signUp' element={<SignUp/>}/>

                    <Route path={"*"} element={<NotFound/>}/>
                </Routes>
            </BrowserRouter>

        </div>
        <Toaster/>
    </>);
};

export default App;