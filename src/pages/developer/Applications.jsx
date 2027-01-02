import Title from "../../Components/ui/Title.jsx";
import ListCard from "../../Components/ui/ListCard.jsx";
import Tag from "../../Components/ui/Tag.jsx";
import {Link} from "react-router-dom";

const Applications = () => {
    const applications = [
        {
            id: 1,
            title: "Frontend developer",
            text: "Paystream Labs",
            action: <Tag variant="interview">Interview</Tag>
        },
        {
            id: 2,
            title: "Mobile developer",
            text: "Kudi Health",
            action: <Tag variant="review">In review</Tag>
        }
    ];

    return (
        <main className="px-5 pt-5">
            <Title text="My applications" size="text-2xl"/>

            {applications.map((application) => (
                <Link
                    key={application.id}
                    to={`/developer/applications/${application.id}/view`}
                    className="block *:-mb-2.5 *:transition-colors *:duration-200 *:hover:bg-mint *:active:bg-mint"
                >
                    <ListCard rows={[application]}/>
                </Link>
            ))}
        </main>
    );
};

export default Applications;