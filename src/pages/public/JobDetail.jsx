import {useAuth} from '../../context/AuthContext.jsx'
import {useEffect, useState} from 'react'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {API} from '../../data/api.js'
import ListCard from '../../Components/ui/ListCard.jsx'
import Verified from '../../Components/ui/Verified.jsx'
import Title from '../../Components/ui/Title.jsx'
import formatMoney from '../../data/formatMoney.js'
import BackButton from "../../Components/ui/BackButton.jsx";


const JobDetail = () => {
    const {user} = useAuth()
    const base = user?.role === 'developer' ? '/developer/find-jobs' : '/jobs'
    const navigate = useNavigate()
    const {id} = useParams()
    const [job, setJob] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    // Logged In validation
    const [isLoggedIn, setIsLoggedIn] = useState(true)


    // Fetch Section
    useEffect(() => {
        const fetchJob = async () => {
            setLoading(true)
            setError('')

            try {
                const res = await fetch(`${API.jobs}/${id}`)
                if (!res.ok) throw new Error('Job not found.')
                setJob(await res.json())
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchJob()
    }, [id])

    if (loading) return <p className="min-h-screen p-4 text-muted">Loading job...</p>
    if (error) return <p className="min-h-screen p-4 text-danger">{error}</p>

    const jobRole = [{id: 'role', title: <Title text="About the role"/>, text: job.role}]
    const jobDetails = [{
        id: 'details',
        title: <Title text="Details"/>,
        text: `${formatMoney(job.pay, job.currency)} a month. ${job.details}`,
    }]

    return (
        <main className="min-h-screen bg-paper px-5  pt-5">
            {/* BackButton Section */}

            <BackButton to={user?.role === 'developer' ? '/developer/find-jobs' : '/find-jobs'}/>

            {/* Info Section */}
            <h1 className="mt-4 text-2xl font-bold text-ink">{job.title}</h1>

            <section className="md:flex md:items-center md:justify-between">
                {/* Company Section */}
                <div className="flex items-center gap-2">
                    <p className="text-muted">{job.company}</p>
                    {job.isVerified && <Verified/>}
                </div>

                {/* Apply Section */}
                <Link to={`${base}/${id}/apply`} className="mt-3 inline-block rounded-lg bg-trust px-4 py-2 font-semibold text-white md:mt-0">
                    Apply now
                </Link>

            </section>

            {/* Cards Section */}
            <article className="md:flex md:gap-4">
                <div className="flex w-full flex-col *:flex-1 *:justify-start md:w-1/2">
                    <ListCard rows={jobRole}/>
                </div>
                <div className="flex w-full flex-col *:flex-1 *:justify-start md:w-1/2">
                    <ListCard rows={jobDetails}/>
                </div>
            </article>
        </main>
    )
}

export default JobDetail