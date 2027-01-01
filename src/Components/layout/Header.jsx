import {useState} from 'react'
import {Menu, X} from 'lucide-react'
import {Link, NavLink, useNavigate} from 'react-router-dom'
import {site} from '../../data/site.js'
import {useAuth} from '../../context/AuthContext.jsx'

const Header = ({isDashboard = false}) => {
    const {user, logout} = useAuth()
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const name = user?.fullName || 'Guest'

    const handleLogout = () => {
        navigate('/')
        logout()
    }
    const publicLinks = site.nav
        .filter((item) => !(user && item.id === 'forEmployers'))
        .map((item) =>
            user && item.id === 'signIn'
                ? {...item, label: 'Dashboard', path: `/${user.role}`}
                : item
        )
    return (
        // Navbar Section
        <header className={`sticky top-0 z-50 flex shrink-0 items-center justify-between gap-3 bg-ink p-4 text-paper md:px-12.5 ${isDashboard ? '' : 'h-18'}`}>
            {/* Left Section */}
            <Link to="/">
                <img src={site.logo} alt="HiringTrust" className="h-7 md:h-10 w-auto"/>
            </Link>

            {/* Right Section */}
            {isDashboard ? (
                <div className="flex min-w-0 items-center gap-3">

                    <Link to={`/${user?.role}/profile`} className="flex min-w-0 items-center gap-2">
                        {user?.fullName
                            && <p>{user.fullName}</p>
                           }

                    </Link>

                </div>
            ) : (
                <>
                    <button type="button" className="cursor-pointer md:hidden" aria-label="Menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={35}/> : <Menu size={35}/>}
                    </button>

                    {/* Links Section */}
                    <nav className={`${isOpen ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col gap-1 bg-ink p-4 md:static md:flex md:w-auto md:flex-row md:gap-3 md:p-0`}>
                        {publicLinks.map(({label, path}) => (
                            <NavLink
                                key={path}
                                to={path}
                                onClick={() => setIsOpen(false)}
                                className={({isActive}) =>
                                    `rounded-[10px] p-2 md:rounded-none md:border-b-2 ${isActive ? 'bg-trust md:border-active md:bg-transparent' : 'md:border-transparent md:opacity-75'}`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>
                </>
            )}
        </header>
    )
}

export default Header