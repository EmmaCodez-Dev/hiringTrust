import Title from "../../Components/ui/Title.jsx";
import Button from "../../Components/ui/Button.jsx";
import ListCard from "../../Components/ui/ListCard.jsx";
import Tag from "../../Components/ui/Tag.jsx";

const ApplicationView = () => {
    const view = [
        {title: 'Sent', text: "28 December", action: <Tag variant={'done'}>Done</Tag>},
        {title: 'Viewed', text: "29 December", action: <Tag variant={'done'}>Done</Tag>},
        {title: 'Interview', text: "12 January", action: <Tag variant={'next'}>Done</Tag>},
        {title: 'Decision', text: "Not yet",},
    ];
    return (
        <section className={'px-5 pt-5'}>
            <Title text={'Frontend developer'} size={'text-2xl'}/>

            <Button className={'my-2'} variant={'secondary'}>Withdraw</Button>
            <ListCard rows={view}/>
        </section>
    );
};

export default ApplicationView;