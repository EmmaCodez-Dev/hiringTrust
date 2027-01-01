import Hero from '/src/Components/home/Hero.jsx'
import HowItWork from '/src/Components/home/HowItWork.jsx'
import FeaturedJobs from "../../Components/home/FeaturedJobs.jsx";
import ForEmployers from "../../Components/home/ForEmployers.jsx";

const Home = () => {
    return (<main className={' bg-paper px-5  pt-5'}>
        <Hero/>
        <HowItWork/>
        <FeaturedJobs/>
        <ForEmployers/>
    </main>);
};

export default Home;