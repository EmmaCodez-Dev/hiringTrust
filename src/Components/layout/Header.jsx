import {useState} from 'react'
import {Menu, X} from 'lucide-react'
import {site} from "../../data/site.js";
import {Link, NavLink} from 'react-router-dom'
import { useAuth } from "../../context/AuthContext.jsx";

const Header = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false)

    return (
        
        // Navbar Section
        <header className="bg-ink  z-50 p-4 text-paper md:flex md:items-center md:justify-between md:px-12.5  sticky top-0">
            <div className="flex items-center justify-between">
                <Link to={'/'}>
                    <img src={site.logo} alt="logo" className={'w-35 md:w-45 '}/>

                </Link>
                <button
                    type="button"
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={35}/> : <Menu size={35}/>}
                </button>
            </div>

            {/* Links Section */}

            <nav className={`${isOpen ? 'flex' : 'hidden'} absolute left-0 top-full z-50 w-full flex-col gap-1 bg-ink p-4 md:static md:flex md:w-auto md:flex-row md:gap-3 md:p-0`}>


                {site.nav.map(({label, path}, id) => (
                    <NavLink
                        to={path}
                        key={id}
                        onClick={() => setIsOpen(false)}
                        className={({isActive}) => `${isActive ? 'bg-trust rounded-[10px] py-2 px-2 md:bg-transparent md:rounded-none md:border-b-2 md:border-active'  : 'md:opacity-75 md:hover-link'} py-2 px-2 `}>
                        {label}
                    </NavLink>
                ))}


            </nav>
        </header>
    )
}

export default Header