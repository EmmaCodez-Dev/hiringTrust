import Title from '../ui/Title.jsx'
import Tag from '../ui/Tag.jsx'
import ListCard from '../ui/ListCard.jsx'
import {site} from '../../data/site.js'
import formatMoney from '../../data/formatMoney.js'
import {Link} from "react-router-dom";

const FeaturedJobs = () => {
    const rows = site.featuredJobs.map(({id, title, company,location, pay, currency} ) => ({
        id,
        title,
        text: `${company}, ${location}, ${formatMoney(pay, currency)} a month`,
        action: <Link to={`/jobs/${id}`}>
            <Tag variant="viewJob">View job</Tag>
        </Link>

    }))

    return (
        // Featured Jobs Section
        <section className="mt-10 px-4 md:px-12.5">
            <Title text="Featured Jobs"/>

            {/* List Section */}
            <ListCard rows={rows}/>

        </section>
    )
}

export default FeaturedJobs