import {useParams, Link} from 'react-router-dom'
import {site} from '../../../data/site.js'
import Title from "../../../Components/ui/Title.jsx";
import ListCard from "../../../Components/ui/ListCard.jsx";

import Verified from "../../../Components/ui/Verified.jsx";
// import formatMoney from '../../../data/formatMoney.js'
import Button from "../../../Components/ui/Button.jsx";

const JobDetail = () => {
    const {id} = useParams()
    const job = site.featuredJobs.find((item) => item.id === id)
    if (!job) return <p className="p-4">Job not found.</p>

    const role = [{id: 'role', title: <Title text="About the role"/>, text: job.role}]
    const details = [{id: 'details', title: <Title text="Details"/>, text: job.details}]


    return (<main className="h-[600px] bg-paper px-4 py-8 md:h-screen md:px-12.5">
        {/* Back Section */}


        {/* Info Section */}
        <h1 className="mt-4 text-2xl font-bold text-ink">{job.title}</h1>

        {/* Apply Section */}

        <section className={'items-centerjustify-between mt3 md:mt-0 md:flex md:fle justify-between'}>



            <div className={'flex  mb-5 md:mt-[-10px] items-center gap-1'}>

                <p className="text-muted">{job.company}</p>

                {job.isVerified &&
                    <Verified/>
                }
            </div>

            <Link to="/sign-in" className={' mt-3 md:mt-0'}>
                <Button>Apply now</Button>
            </Link>
        </section>


        <article className="md:flex md:gap-4">

            <div className={'flex w-full flex-col *:flex-1 *:justify-start md:w-1/2'}>

                <ListCard rows={role}/>

            </div>
            <div className={'flex w-full flex-col *:flex-1 *:justify-start md:w-1/2'}>

                <ListCard rows={details}/>
            </div>
        </article>


        {/*salary*/}
        {/*<p className="mt-2 font-bold">{formatMoney(job.pay, job.currency)} a month</p>*/}


    </main>);
};

export default JobDetail;