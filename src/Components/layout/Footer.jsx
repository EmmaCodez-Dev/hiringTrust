import {site} from '../../data/site.js'
import {NavLink} from "react-router-dom";

const Footer = () => {
    return (<footer className={'flex items-center justify-between bg-ink px-4 py-5 md:px-12.5'}>


            {/*Left*/}
            <section className={'w-[65%] text-paper/60'}>
                <img src={site.logo} alt="logo" className={'w-40'}/>
                <p className={'text-[12px]'}>Jobs, applications and interviews for developers.</p>
            </section>

            {/*Right*/}
            <section className={'gap- w- flex flex-wrap text-paper'}>
                {site.footer.map(({label}, id) => (<NavLink key={id} className={'mr-1 text-[13px]'} to={'/'}>{label}</NavLink>))}

            </section>

        </footer>);
};

export default Footer;