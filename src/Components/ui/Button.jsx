const variants = {
    primary: `bg-trust text-paper hover:bg-[#0B614B] active:bg-[#08483A]`,
    secondary: 'bg-white text-ink border border-line hover:bg-paper',
    premium: 'bg-gold text-ink',
    danger: 'bg-danger text-paper',
}

const Button = ({ children, variant = 'primary',bg, rounded='rounded-lg', className = '', ...props }) => {
    return (
        // Button Section
        <button
            type="button"
            className={`${rounded} ${bg} cursor-pointer block  rounded-lg px-6 py-3 md:px-10  font-semibold ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button