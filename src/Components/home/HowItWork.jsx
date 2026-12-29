import {site} from "../../data/site.js";
import Title from "../ui/Title.jsx";

const HowItWork = () => {

    return (<section className="px-4  md:px-12.5 mt-5">

        <Title text={'How it works'}/>

        <div className={'justify-between gap-5 md:flex mt-5'}>

            {site.howItWorks.map(({num, title, description}) => {


                return (


                    <div key={title} className={'mb-3 rounded-[10px] border border-line bg-white p-4 md:w-full'}>
                        <h3 className={'font-bold  text-ink '}>{num}. {title}</h3>
                        <p className={'mt-1 text-muted text-[13px]'}>{description}</p>
                    </div>)
            })}


        </div>
    </section>);
};

export default HowItWork;