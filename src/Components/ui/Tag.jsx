const variants = {
    done: 'bg-mint text-trust border border-ink', booked: 'bg-gold text-[14px] text-ink border border-trust', viewJob: 'bg-transparent text-ink text-[12px]  flex justify-center items-center  border-2 border-line font-semibold rounded-md px-[15px] py-[13px] hover-view ',
    interview: 'bg-gold text-[14px] text-ink border border-trust', review: 'bg-mint text-trust border border-trust',next:'bg-gold text-[14px] text-ink border border-trust'
}

const Tag = ({children, variant = 'done'}) => {
    return (// Tag Section
        <span className={`rounded-full  px-2 ${variants[variant]}`}>
            {children}
        </span>)
}

export default Tag