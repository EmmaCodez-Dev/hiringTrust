const ListRows = ({rows}) => {
    return (
        // Box Section
        <div className="mt-4 bg-white  flex flex-col justify-center rounded-[10px] border border-line px-3 py-[20px]">
            {rows.map(({id, title, text, action}, index) => (
                <div key={id}>
                    {/* Divider Section */}
                    {index > 0 && <hr className="my-[10px] text-line"/>}

                    {/* Row Section */}
                    <div className="flex items-center justify-between gap-5 ">
                        <span className={'w-[65%]'}>
                            <h3 className="font-bold text-ink">{title}</h3>
                            <p className="text-[13px] text-muted">{text}</p>
                        </span>

                        {/* Right Section */}
                        {action}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ListRows