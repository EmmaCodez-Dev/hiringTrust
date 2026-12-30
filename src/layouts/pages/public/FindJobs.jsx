import {useState} from 'react'
import {site} from '../../../data/site.js'
import SearchBar from '../../../Components/ui/SearchBar.jsx'
import JobList from '../../../Components/jobs/JobList.jsx'

const FindJobs = () => {
    const [search, setSearch] = useState('')
    const query = search.trim().toLowerCase()

    // Filter Section
    const results = site.findJobs.filter(({title, company, location, stack = ''}) =>
        `${title} ${company} ${location} ${stack}`.toLowerCase().includes(query)
    )

    return (
        <main className="min-h-screen pb-10  bg-paper px-4 md:px-12.5">
            {/* Sub-Heading Section */}
            <h1 className="pt-4  text-3xl font-bold text-ink">Find jobs</h1>

            {/* Search Section */}
            <SearchBar search={search} setSearch={setSearch}/>

            {/* Jobs Section */}
            <JobList jobs={results}/>
        </main>
    )
}

export default FindJobs