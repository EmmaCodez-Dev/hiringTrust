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