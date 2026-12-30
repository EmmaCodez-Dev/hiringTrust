import Title from '../ui/Title.jsx'
import Tag from '../ui/Tag.jsx'
import ListCard from '../ui/ListCard.jsx'
import {site} from '../../data/site.js'
import formatMoney from '../../data/formatMoney.js'
import {Link} from "react-router-dom";
import {useState} from 'react';

const FeaturedJobs = () => {


    // const jobs = site.findJobs.map(({id, title, company, location, pay, currency}) => ({
    //     id,
    //     title,
    //     text: `${company}, ${location}, ${formatMoney(pay, currency)} a month`,
    //     action: <Link to={`/jobs/${id}`}>
    //         <Tag variant="viewJob">View job</Tag>
    //     </Link>
    //
    // }))

    // const [featuredJobs] = useState(() => {
    //     const savedJobs = sessionStorage.getItem('featuredJobs');
    //
    //     if (savedJobs) {
    //         return JSON.parse(savedJobs);
    //     }
    ////////////////////////////////

    const [featuredJobs] = useState(() => {
        const activeFeaturedJobs = site.findJobs.filter(
            job =>
                job.featured &&
                job.promotionStatus === 'active' &&
                new Date(job.featuredUntil) > new Date()
        );

        const savedJobs = sessionStorage.getItem('featuredJobs');

        if (savedJobs) {
            const savedIds = JSON.parse(savedJobs);

            const validJobs = savedIds
                .map(id => activeFeaturedJobs.find(job => job.id === id))
                .filter(Boolean);

            if (validJobs.length === savedIds.length) {
                return validJobs;
            }
        }

        const randomJobs = [...activeFeaturedJobs]
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        sessionStorage.setItem(
            'featuredJobs',
            JSON.stringify(randomJobs.map(job => job.id))
        );

        return randomJobs;
    });

    ////////////////////////////////////

    // const jobs = [...site.findJobs]
    //     .sort(() => Math.random() - 0.5)
    //     .slice(0, 3)
    //     .map(({id, title, company, location, pay, currency}) => ({
    //         id,
    //         title,
    //         text: `${company}, ${location}, ${formatMoney(pay, currency)} a month`,
    //         action: (
    //             <Link to={`/jobs/${id}`}>
    //                 <Tag variant="viewJob">View job</Tag>
    //             </Link>
    //         )
    //     }));

    //////////////////////////////

    const jobs = featuredJobs.map(({id, title, company, location, pay, currency}) => ({
        id,
        title,
        text: `${company}, ${location}, ${formatMoney(pay, currency)} a month`,
        action: (
            <Link to={`/jobs/${id}`}>
                <Tag variant="viewJob">View job</Tag>
            </Link>
        )
    }));

    return (// Featured Jobs Section
        <section className="mt-10 px-4 md:px-12.5">
            <Title text="Featured Jobs"/>

            {/* List Section */}
            <ListCard rows={jobs}/>

        </section>)
}

export default FeaturedJobs