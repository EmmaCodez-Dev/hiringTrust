import {Link, Outlet} from "react-router-dom";
import {site} from "../data/site.js";
const sideBarClass = "bg-mint rounded-[7px] mb-1 py-2 px-3 font block text-trust md:text-[16px]";
const DashboardLayout = () => {
    return (
        <main className={' h-screen md:flex'}>
            <section className={'md:w-[20%] md:border-r-2 md:bg-white md:p-[30px_10px]'}>
                <ul>

                    {site.dashboardLayout.map(({path, label}) => (

                        <Link key={path} to={path} className={sideBarClass}>

                            <li>{label}</li>
                        </Link>
                    ))}
                </ul>

            </section>
            <section className={'md:w-[80%] md:bg-paper'}>

                <Outlet/>

            </section>

        </main>
    );
};

export default DashboardLayout;