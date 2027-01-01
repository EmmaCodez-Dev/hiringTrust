import {useEffect, useRef} from 'react'
import {NavLink, Outlet, useLocation} from 'react-router-dom'
import {Briefcase, House, MessageSquare, Search, Settings} from 'lucide-react'
import Header from '../Components/layout/Header.jsx'
import {dashboardNav, bottomTabs} from '../data/dashboardNav.js'
import {useAuth} from '../context/AuthContext.jsx'

const icons = {Dashboard: House, 'Find jobs': Search, Jobs: Briefcase, Applications: Briefcase, Applicants: Briefcase, Messages: MessageSquare, Settings}

const DashboardLayout = () => {

    const {pathname} = useLocation()
    const contentRef = useRef(null)
    /////////////////
    const {user} = useAuth()
    const links = dashboardNav[user.role]
    const tabs = links.filter(({label}) => bottomTabs[user.role].includes(label))

    // Scroll Section
    useEffect(() => {
        contentRef.current?.scrollTo(0, 0)
    }, [pathname])

    return (
        <div className="flex h-dvh flex-col overflow-hidden">
            {/* Header Section */}
            <Header isDashboard/>

            <div className="flex min-h-0 flex-1">
                {/* Sidebar Section (large screens) */}
                <aside className="hidden w-60 shrink-0 overflow-y-auto border-r border-line bg-white p-3 md:block">
                    {links.map(({path, label}) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={label === 'Dashboard'}
                            className={({isActive}) =>
                                `mb-1 block  hover-dash rounded-[7px] px-3 py-2 ${isActive ? 'bg-mint font-semibold text-trust' : 'text-ink'}`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}


                </aside>

                {/* Page Section */}
                <section ref={contentRef} className="flex-1 overflow-y-auto bg-paper">
                    <Outlet/>
                </section>
            </div>

            {/* Bottom Menu Section (phones) */}
            <nav className="flex shrink-0 border-t border-line bg-white md:hidden">
                {tabs.map(({label, path}) => {
                    const Icon = icons[label]
                    return (
                        <NavLink key={path} to={path} end={label === 'Dashboard'}
                                 className={({isActive}) => `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] ${isActive ? 'font-bold text-trust' : 'text-muted'}`}>
                            <Icon size={20}/>
                            {label}
                        </NavLink>
                    )
                })}
            </nav>
        </div>
    )
}

export default DashboardLayout