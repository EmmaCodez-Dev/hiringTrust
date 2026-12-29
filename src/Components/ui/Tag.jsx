import {NavLink} from "react-router-dom";

const variants = {
    done: 'bg-mint text-trust', booked: 'bg-gold text-[14px] text-ink', viewJob: 'bg-transparent text-ink text-[13px]  flex justify-center items-center  border-2 border-line font-semibold rounded-md w-[30%] md:w-25 px-[9px] py-[10px] hover-view ',
}

const Tag = ({children, variant = 'done'}) => {
    return (// Tag Section
        <NavLink to={'/'} className={`rounded-full  px-2 ${variants[variant]}`}>
            {children}
        </NavLink>)
}

export default Tag