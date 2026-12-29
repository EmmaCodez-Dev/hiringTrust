import Title from '../ui/Title.jsx'
import Tag from '../ui/Tag.jsx'
import ListCard from '../ui/ListCard.jsx'
import {site} from '../../data/site.js'
import formatMoney from '../../data/formatMoney.js'

const FeaturedJobs = () => {
    const rows = site.featuredJobs.map(({title, description, pay, currency}, index) => ({
        id: index,
        title,
        text: `${description}, ${formatMoney(pay, currency)} a month`,
        action: <Tag variant="viewJob">View job</Tag>,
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