import {Link} from 'react-router-dom'
import ListCard from '../ui/ListCard.jsx'
import Tag from '../ui/Tag.jsx'
import formatMoney from '../../data/formatMoney.js'

const JobList = ({jobs}) => {
    if (jobs.length === 0) return <p className="mt-4 text-muted">No jobs match your search.</p>

    const rows = jobs.map(({id, title, company, location, pay, currency}) => ({
        id,
        title,
        text: `${company}, ${location}, ${formatMoney(pay, currency)} a month`,
        action: <Link to={`/jobs/${id}`}><Tag variant="viewJob">View job</Tag></Link>,
    }))

    return (
        // Job List Section
        <ListCard rows={rows}/>
    )
}

export default JobList