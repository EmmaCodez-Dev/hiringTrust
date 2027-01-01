import {Link} from 'react-router-dom'
import {ArrowLeft} from 'lucide-react'

const BackButton = ({to, className = ''}) => {
  return (
      // Back Button Section
      <Link to={to} className={`inline-flex items-center gap-1 text-trust ${className}`}>
        <ArrowLeft size={16}/>
        Back
      </Link>
  )
}

export default BackButton