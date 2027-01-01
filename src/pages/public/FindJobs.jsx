import {useEffect, useState} from 'react'
import SearchBar from '../../Components/ui/SearchBar.jsx'
import JobList from '../../Components/jobs/JobList.jsx'
import {API} from '../../data/api.js'
import {useLocation} from 'react-router-dom'


const FindJobs = () => {
    const {pathname} = useLocation()
    const stickyTop = pathname.startsWith('/developer') ? 'top-0' : 'top-18'
    const [search, setSearch] = useState('')
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const query = search.trim().toLowerCase()

    // Fetch Section
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch(API.jobs)
                if (!res.ok) throw new Error('Could not load jobs')
                setJobs(await res.json())
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchJobs()
    }, [])

    // Filter Section
    const results = jobs.filter(({title, company,role, location, stack = ''}) =>
        `${title} ${company} ${role} ${location} ${stack}`.toLowerCase().includes(query)
    )

    return (
        <main className="min-h-screen bg-paper px-4 pb-10 md:px-12.5">
            {/* Sub-Heading Section */}
            <h1 className="pt-4 text-3xl font-bold text-ink">Find jobs</h1>

            {/* Search Section */}
            <div className={`sticky z-10 bg-paper py-2 ${stickyTop}`}>
                <SearchBar search={search} setSearch={setSearch}/>
            </div>

            {/* Jobs Section */}
            {loading && <p className="mt-4 text-muted">Loading jobs...</p>}
            {error && <p className="mt-4 text-danger">{error}</p>}
            {!loading && !error && <JobList jobs={results}/>}
        </main>
    )
}

export default FindJobs