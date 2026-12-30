const SearchBar = ({search, setSearch}) => {
    return (
        // Search Section
        <section className="mt-1">
            <input
                type="search"
                value={search}
                onChange={(ev) => setSearch(ev.target.value)}
                placeholder="Search by role, stack or city"
                className="w-full rounded-[8px] border border-line bg-white p-[10px_10px] outline-none placeholder:text-[14px] focus:border-trust"
            />
        </section>
    )
}

export default SearchBar