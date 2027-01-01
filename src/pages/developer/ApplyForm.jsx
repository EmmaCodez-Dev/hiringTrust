import {useEffect, useState} from 'react'
import {Navigate, useLocation, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'sonner'
import Button from '../../Components/ui/Button.jsx'
import {API} from '../../data/api.js'
import {useAuth} from '../../context/AuthContext.jsx'

const inputClass = 'mt-1 w-full resize-none rounded-[10px] border-2 border-line p-[8px_13px] outline-none focus:border-trust'
const labelClass = 'mt-3 block font-semibold text-ink'
const cardClass = 'rounded-2xl border border-line bg-white p-5 md:mx-auto md:w-1/2'

const ApplyForm = () => {
    const navigate = useNavigate()
    const {id} = useParams()
    const {user} = useAuth()
    const {pathname} = useLocation()
    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(false)

    // Job Section
    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await fetch(`${API.jobs}/${id}`)
                if (res.ok) setJob(await res.json())
            } catch (err) {
                console.error(err.message)
            }
        }

        fetchJob()
    }, [id])

    // Login Check Section
    if (!user) return <Navigate to="/sign-in" replace state={{from: pathname}}/>
    if (user.role !== 'developer') return <p className="min-h-screen p-4">Only developers can apply.</p>

    // Submit Section
    const handleSubmit = async (ev) => {
        ev.preventDefault()
        const data = Object.fromEntries(new FormData(ev.currentTarget))
        setLoading(true)

        try {
            const res = await fetch(API.applications, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({...data, jobId: id, userId: user.id, status: 'sent'}),
            })
            if (!res.ok) throw new Error('Could not send your application.')

            navigate(`/developer/find-jobs/${id}/sent`, {replace: true})
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-paper px-5 py-5">
            {/* Form Section */}
            <form onSubmit={handleSubmit} className={cardClass}>
                <h1 className="text-2xl font-bold text-ink">Apply: {job?.title || 'this job'}</h1>

                <label htmlFor="cv" className={labelClass}>CV link</label>
                <input id="cv" name="cv" type="url" required placeholder="https://..." className={inputClass}/>

                <label htmlFor="portfolio" className={labelClass}>Portfolio link</label>
                <input id="portfolio" name="portfolio" type="url" placeholder="https://..." className={inputClass}/>

                <label htmlFor="note" className={labelClass}>Why this job?</label>
                <textarea id="note" name="note" rows={4} required className={inputClass}/>

                <Button type="submit" disabled={loading} className="mt-5">
                    {loading ? 'Sending...' : 'Send application'}
                </Button>
            </form>
        </main>
    )
}

export default ApplyForm