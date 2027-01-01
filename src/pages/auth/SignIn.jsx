import {useState} from 'react'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import {Dot} from 'lucide-react'
import {toast} from 'sonner'
import Button from '../../Components/ui/Button.jsx'
import {API} from '../../data/api.js'
import {useAuth} from '../../context/AuthContext.jsx'

const inputClass = 'mt-1 w-full rounded-[10px] border-2 border-line p-[8px_13px] outline-none placeholder:text-sm focus:border-trust'
const labelClass = 'mt-3 block font-semibold text-ink'
const wrongLogin = 'Email or password is wrong. Try again or reset your password.'

const SignIn = () => {
    const {login} = useAuth()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const location = useLocation()


    const handleSubmit = async (ev) => {
        ev.preventDefault()
        const data = Object.fromEntries(new FormData(ev.currentTarget))
        setError('')
        setLoading(true)

        try {
            const res = await fetch(API.users)
            if (!res.ok) throw new Error('Something went wrong. Please try again.')

            const users = await res.json()
            const user = users.find((item) => item.email?.toLowerCase() === data.email.toLowerCase() && item.password === data.password)
            if (!user) throw new Error(wrongLogin)

            const {password, ...safeUser} = user
            login(safeUser)
            toast.success('Welcome back!')
            navigate(user.role === 'employer' ? '/employer' : '/developer', {replace: true})
            navigate(location.state?.from || `/${user.role}`, {replace: true})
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
                <h1 className="text-2xl font-bold text-ink">Sign in</h1>
                {error
                    ? <p role="alert" className="text-sm text-danger">{error}</p>
                    : <p className="text-muted">Welcome back.</p>}

                {/* Form Section */}
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input id="email" name="email" type="email" required placeholder="you@gmail.com" className={inputClass}/>

                    <label htmlFor="password" className={labelClass}>Password</label>
                    <input id="password" name="password" type="password" required placeholder="••••••••" className={inputClass}/>

                    <Button type="submit" disabled={loading} className="mt-5 text-sm">
                        {loading ? 'Signing in...' : 'Sign in'}
                    </Button>
                </form>

                {/* Bottom Section */}
                <div className="mt-8 flex text-sm">
                    <Link to="/forgot-password" className="text-muted">Forgot password?</Link>
                    <Dot className="text-muted"/>
                    <Link to="/sign-up" className="text-trust">Create account</Link>
                </div>
            </section>
        </main>
    )
}

export default SignIn