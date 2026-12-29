import Hero from '/src/Components/home/Hero.jsx'
import HowItWork from '/src/Components/home/HowItWork.jsx'
import FeaturedJobs from "../../../Components/home/FeaturedJobs.jsx";
import ForEmployers from "../../../Components/home/ForEmployers.jsx";

const Home = () => {
    return (<div className={' bg-paper'}>
        <Hero/>
        <HowItWork/>
        <FeaturedJobs/>
        <ForEmployers/>
    </div>);
};

export default Home;