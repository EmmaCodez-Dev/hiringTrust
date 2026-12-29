import Hero from '/src/Components/home/Hero.jsx'
import HowItWork from '/src/Components/home/HowItWork.jsx'
import FeaturedJobs from "../../../Components/home/FeaturedJobs.jsx";
const Home = () => {
    return (<div className={'h-450 bg-paper'}>
        <Hero/>
        <HowItWork/>
        <FeaturedJobs/>
    </div>);
};

export default Home;