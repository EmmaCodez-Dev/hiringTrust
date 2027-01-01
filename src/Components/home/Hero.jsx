import Button from '/src/Components/ui/Button.jsx'
import {NavLink} from 'react-router-dom'
import Verified from '/src/Components/ui/Verified.jsx'
import ListCard from '/src/Components/ui/ListCard.jsx'
import Tag from '/src/Components/ui/Tag.jsx'

const Hero = () => {
    const applications = [
        {
            id: 1, title: 'Applied', text: 'Frontend Developer',
            action: <Tag>Done</Tag>
        },
        {
            id: 2, title: 'Interview', text: 'Tue 12 Jan, 10:00',
            action: <Tag variant="booked">Booked</Tag>
        },
    ]

    return (<section className={'h-[600px] bg-mint px-4 pt-10 pb-10 md:flex md:h-[470px] md:items-center md:justify-center md:gap-5 md:px-12.5'}>
        {/*left*/}
        <article className={'md:pt10 md:w-[60%]'}>
            <h1 className={'text-[40px] leading-11 font-bold text-ink md:text-[65px] md:leading-[70px]'}>Hire developers you can trust</h1>
            <p className={'mt-5 text-[15px] font-semibold text-muted md:mt-4 md:text-[20px]'}>Verified employers post real jobs. Developers apply once and see where every application stands.</p>

            <div className={'mt-8 flex items-center gap-2'}>
                <NavLink to="/find-jobs">
                    <Button className={'cursor-pointer'}>Find a job</Button>
                </NavLink>
                <NavLink to={'/for-employers'}>
                    <Button variant={'secondary'} className={'cursor-pointer'}>Post a job</Button>
                </NavLink>
            </div>
        </article>
        {/*right section*/}

        <div className={'mt-10 w-full rounded-[13px] border border-line bg-white p-[20px_10px] md:h-[250px] md:w-[40%]'}>
                <span>

                    <span className={'flex items-center gap-1'}>
                        <h2 className={'text-[20px] font-bold text-ink'}>Emma Codez  </h2
                        >
                     <Verified/>
                    </span>
                <p className={'mt-[-4px] text-[14px] text-muted'}>React developer, Lagos</p>
                </span>
            {/*inner span*/}


            <ListCard rows={applications}/>


        </div>

    </section>);
};

export default Hero;