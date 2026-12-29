import {site} from "../../data/site.js";

const HowItWork = () => {

    return (<section className="px-4 text-[13px] md:px-12.5 ">
        <h3 className={'text-ink mt-10 mb-10 font-bold text-lg '}>How it works</h3>

        <div className={'md:flex justify-between gap-5 '}>

            {site.howItWorks.map(({num, title, description}) => {

                ;
                return (


                    <div key={title} className={'mb-3 rounded-[10px] border border-line md:w-full bg-white p-4 '}>
                        <h3 className={'font-bold text-ink font-bold'}>{num}. {title}</h3>
                        <p className={'text-muted mt-1'}>{description}</p>
                    </div>)
            })}


        </div>
    </section>);
};

export default HowItWork;