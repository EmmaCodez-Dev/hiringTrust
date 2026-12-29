import {NavLink} from "react-router-dom";

const variants = {
    done: 'bg-mint text-trust', booked: 'bg-gold text-[14px] text-ink', viewJob: 'bg-transparent text-ink text-[12px]  flex justify-center items-center  border-2 border-line font-semibold rounded-md px-[7px] py-[7px] hover-view ',
}

const Tag = ({children, variant = 'done'}) => {
    return (// Tag Section
        <NavLink to={'/'} className={`rounded-full  px-2 ${variants[variant]}`}>
            {children}
        </NavLink>)
}

export default Tag