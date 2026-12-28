import Header from "./Components/layout/Header.jsx";
import Home from "./layouts/pages/public/Home.jsx";
import FindJobs from "./layouts/pages/public/FindJobs.jsx";
import ForEmployers from "./layouts/pages/public/ForEmployers.jsx";
import Pricing from "./layouts/pages/public/Pricing.jsx";
import NotFound from "./layouts/pages/public/NotFound.jsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import { Toaster} from "sonner";

const App = () => {
    return (
        <>
            <div className={'font-sans'}>

                <BrowserRouter>
                <Header/>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/findJobs" element={<FindJobs/>}/>
                        <Route path="/forEmployers" element={<ForEmployers/>}/>
                        <Route path='/pricing' element={<Pricing/>}/>
                        <Route path={"*"} element={<NotFound/>}/>
                    </Routes>
                </BrowserRouter>

            </div>
            <Toaster/>
        </>
    );
};

export default App;