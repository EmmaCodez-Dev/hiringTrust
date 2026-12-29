import Button from '/src/Components/ui/Button.jsx'
import {NavLink} from 'react-router-dom'
import Verified from '/src/Components/ui/Verified.jsx'
import {Check} from 'lucide-react'

const Hero = () => {
    const date = new Date().toLocaleDateString();

    return (<section className={'h-[530px] bg-mint px-4 pb-10 md:flex md:h-[450px] md:items-center md:justify-center md:gap-5 md:px-12.5'}>
        {/*left*/}
        <article className={'pt-10 md:w-[60%]'}>
            <h1 className={'text-[35px] leading-9 font-bold text-ink md:text-[50px] md:leading-[50px]'}>Hire developers you can trust</h1>
            <p className={'mt-2 text-[12px] font-semibold text-muted md:mt-4 md:text-[15px]'}>Verified employers post real jobs. Developers apply once and see where every application stands</p>

            <div className={'mt-5 flex items-center gap-2'}>
                <NavLink to="/findJobs">
                    <Button className={'cursor-pointer'}>Find a job</Button>
                </NavLink>
                <NavLink to={'/forEmployers'}>
                    <Button variant={'secondary'} className={'cursor-pointer'}>Post a job</Button>
                </NavLink>
            </div>
        </article>
        {/*right section*/}

        <div className={'mt-10 w-full rounded-lg border border-line bg-paper p-[10px_8px] md:h-[250px] md:w-[40%]'}>
                <span className={''}>

                    <span className={'flex items-center gap-1'}>
                        <h2 className={'text-[20px] font-bold text-ink'}>Ada Obi  </h2
                        >
                     <Verified/>
                    </span>
                <p className={'mt-[-4px] text-[14px] text-muted'}>React developer, Lagos</p>
                </span>
            {/*inner span*/}
            <div className={'h- mt-4 flex flex-col justify-center rounded-[10px] border border-line px-3 py-[20px]'}>

                <div className={'item-center flex items-center justify-between'}>
                    <span className={''}>
                        <h3 className={'font-bold text-ink'}>Applied</h3>
                        <p className={'text-[13px] text-muted'}>Frontend Developer</p>
                    </span>
                    <span className={'rounded-full bg-mint px-2 text-trust'}>Done</span>
                </div>
                <hr className={'my-[10px] text-line'}/>
                <div className={'item-center flex items-center justify-between'}>
                    <span className={''}>
                        <h3 className={'font-bold text-ink'}>Applied</h3>
                        <p className={'text-[13px] text-muted'}>{date}</p>
                    </span>
                    <span className={'rounded-full bg-gold px-2 text-[14px] text-ink'}>Booked</span>
                </div>

            < /div>


        </div>

    </section>);
};

export default Hero;