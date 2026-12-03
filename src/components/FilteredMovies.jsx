import { FiSearch, FiChevronDown } from "react-icons/fi";

const FilteredMovies = ({search,setSearch,sortBy,setSortBy}) => {
  return (
    <div className="m-4 sm:m-7">
        <h1 className="text-white text-2xl sm:text-3xl font-semibold tracking-wide mb-3">Explore Movies</h1>
        <div className="flex flex-col gap-4 md:flex-row ">
          <div className="flex flex-1 items-center gap-3 rounded-lg bg-[#1C202B] px-4">
            <FiSearch className="shrink-0 text-[#A0A6B5]" />
            <input
              type="text"
              placeholder="Search for movies..."
              className="w-full bg-transparent py-3 text-white outline-none placeholder:text-[#A0A6B5]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none rounded-lg bg-[#1C202B] py-3 pl-4 pr-10 text-white outline-none md:w-52"
            >
              <option value={"popularity"}>Sort by: Popularity</option>
              <option value={"rating"}>Sort by: Rating</option>
              <option value={"date"}>Sort by: Release Date</option>
            </select>
            <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A6B5]" />
          </div>
        </div>
      </div>
  )
}

export default FilteredMovies