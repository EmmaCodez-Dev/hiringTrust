import Title from "../../Components/ui/Title.jsx";
import {API} from "../../data/api.js";
import {Link, useParams} from "react-router-dom";
import {useEffect, useState} from "react";

const ApplicationSent = () => {
    const [job, setJob] = useState(null);
    const {id} = useParams();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`${API.jobs}/${id}`)
                if (res.ok) setJob(await res.json());
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false)
            }
        }
        fetchData();
    }, [id])
    return (<section className={'px-5 pt-5'}>
        <Title text={'Application Sent'} size={' text-2xl '}/>
        <article className={'rounded-[10px] border border-line bg-white p-3'}>
            <p className={'text-sm text-ink'}>{loading ? 'Loading...' : `${job?.company || 'The employer'} has your application. A confirmation was also emailed to you. `}
            </p>
            {!loading &&
                <Link to="/developer/applications" className="mt-4 inline-block rounded-lg bg-trust px-4 py-2 font-semibold text-white">
                    View application
                </Link>
            }
        </article>
    </section>);
};

export default ApplicationSent;