import Title from "../../Components/ui/Title.jsx";
import DashboardCard from "../../Components/ui/DashboardCard.jsx";
import ListCard from "../../Components/ui/ListCard.jsx";
import Tag from "../../Components/ui/Tag.jsx";
import {useAuth} from '../../context/AuthContext.jsx'


const Dashboard = () => {
    const {user} = useAuth()
    const firstName = user.fullName?.trim().split(' ')[0]

    const row = [
        {
            id: 1, title: 'Frontend developer', text: 'Paystream Labs',
            action: <Tag variant="booked">Interview</Tag>
        },
        {
            id: 2, title: 'Mobile developer', text: 'Kudi Health',
            action: <Tag variant="review">In review</Tag>
        },
    ]
    const stats = [
        { id: 1, title: 2, text: 'Application' },
        { id: 2, title: 1, text: 'Interview' },
        { id: 3, title: '80%', text: 'Profile complete' },
    ]


    return (
        <main className={'p-5'}>
            <Title text={`Hello, ${firstName}`} size={'md:text-2xl text-2xl '} />

            <section className="md:flex md:justify-between md:gap-5">
                {stats.map(stat => (
                    <DashboardCard key={stat.id} {...stat} text={`${stat.text}${stat.title > 1 ? 's' : ''}`} />
                ))}
            </section>
            <ListCard rows={row}/>
        </main>
    );
};

export default Dashboard;