import {Check} from 'lucide-react'

const Verified = ({className = ''}) => {
    return (
        // Verified Badge Section
        <span className={`inline-flex w-fit items-center gap-1 rounded-full bg-mint px-2 py-0.5 font-bold text-trust ${className}`}>
            <Check size={14} strokeWidth={3}/>
            <span className="text-[13px]">Verified</span>
        </span>
    )
}

export default Verified