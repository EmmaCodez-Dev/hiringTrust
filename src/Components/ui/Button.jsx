const variants = {
    primary: 'bg-trust text-white enabled:hover:bg-[#0B614B]',
    secondary: 'bg-white text-ink border border-line enabled:hover:bg-paper',
    premium: 'bg-gold text-ink enabled:hover:brightness-95',
    danger: 'bg-danger text-white enabled:hover:brightness-90',
}

const Button = ({children, variant = 'primary', rounded = 'rounded-lg', className = '', ...props}) => {
    return (
        // Button Section
        <button
            type="button"
            className={`cursor-pointer px-4 py-2 font-semibold disabled:cursor-default ${rounded} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button