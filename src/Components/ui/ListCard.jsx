
const ListRows = ({rows}) => {
    return (
        // Box Section
        <div className="mt-4 flex flex-col justify-center rounded-[10px] border border-line bg-white px-3 py-[20px]">
            {rows.map(({id, title, text, action}, index) => (
                <div key={id}>
                    {/* Divider Section */}
                    {index > 0 && <hr className="my-[10px] text-line"/>}

                    {/* Row Section */}
                    <div className="flex items-center justify-between gap-5">
                        {/* Left Section */}
                        <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-ink">{title}</h3>
                            <p className="text-[13px] text-muted">{text}</p>
                        </div>

                        {/* Right Section */}
                        <div className="shrink-0">{action}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ListRows