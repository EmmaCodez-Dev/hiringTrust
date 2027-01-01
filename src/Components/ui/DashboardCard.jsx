/*
const DashboardCard = ({dash}) => {
    return (
        // Box Section
        <div className="mt-4 flex w-full flex-col justify-center rounded-[10px] border border-line bg-white px-3 py-[20px]">
            {dash.map(({id, title, text,}) => (
                <div key={id} className={'w-full'}>


                    <h3 className="font-bold text-ink text-3xl">{title}</h3>
                    <p className="text-[13px] text-ink">{text}</p>


                </div>
            ))}
        </div>
    )
}

export default DashboardCard


**/
////////////////////////////////////


const DashboardCard = ({ title, text }) => {
    return (
        <div className="mt-4 flex w-full flex-col justify-center rounded-[10px] border border-line bg-white px-3 py-[20px]">
            <h3 className="font-bold text-ink text-3xl">{title}</h3>
            <p className="text-[13px] text-ink">{text}</p>
        </div>
    )
}

export default DashboardCard;