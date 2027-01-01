import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {toast} from 'sonner'
import Button from '../../Components/ui/Button.jsx'
import {site} from '../../data/site.js'
import {API} from '../../data/api.js'

const inputClass = 'mt-1 w-full rounded-[10px] border-2 border-line p-[8px_13px] outline-none placeholder:text-sm focus:border-trust'
const labelClass = 'mt-3 block font-semibold text-ink'

const SignUp = () => {
    const navigate = useNavigate()
    const [role, setRole] = useState(site.roles[0])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (ev) => {
        ev.preventDefault()
        const data = Object.fromEntries(new FormData(ev.currentTarget))
        setError('')
        setLoading(true)

        try {
            const res = await fetch(API.users, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({...data, role, isVerified: false}),
            })
            if (!res.ok) throw new Error('Failed to create account. Please try again.')

            toast.success('Account created. Please sign in.')
            navigate('/sign-in')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-paper px-4 py-10 md:px-12.5">
            {/* Card Section */}
            <section className="rounded-2xl border border-line bg-white p-[20px_15px] md:mx-auto md:w-[35%]">
                <h1 className="text-2xl font-bold text-ink">Create your account</h1>
                {error
                    ? <p role="alert" className="mt-1 text-sm text-danger">{error}</p>
                    : <p className="mt-1 text-sm text-muted">Choose how you will use HiringTrust</p>}

                {/* Role Section */}
                <div className="mt-3 flex gap-2">
                    {site.roles.map((item) => (
                        <Button key={item} variant={role === item ? 'primary' : 'secondary'} className="w-1/2 text-sm" onClick={() => setRole(item)}>
                            {item === 'developer' ? 'I am a developer' : 'I am hiring'}
                        </Button>
                    ))}
                </div>

                {/* Form Section */}
                <form onSubmit={handleSubmit}>
                    <label htmlFor="fullName" className={labelClass}>Full Name</label>
                    <input id="fullName" name="fullName" type="text" required placeholder="John Doe" className={inputClass}/>

                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input id="email" name="email" type="email" required placeholder="johndoe@gmail.com" className={inputClass}/>

                    <label htmlFor="password" className={labelClass}>Password</label>
                    <input id="password" name="password" type="password" required minLength={6} placeholder="At least 6 characters" className={inputClass}/>

                    <Button type="submit" disabled={loading} className="mt-5 text-sm">
                        {loading ? 'Creating account...' : 'Create account'}
                    </Button>
                </form>

                {/* Bottom Section */}
                <p className="mt-5 flex gap-4 text-sm">
                    Already have an account?
                    <Link to="/sign-in" className="text-trust">Sign in</Link>
                </p>
            </section>
        </main>
    )
}

export default SignUp