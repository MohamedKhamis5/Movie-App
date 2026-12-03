import { useState } from "react";
import AllMovies from "../components/AllMovies";
import FilteredMovies from "../components/FilteredMovies";
const Movies = ({ loading, error, allMovies, favourites, toggleFavourite }) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popularity");
  const filtered = allMovies
    .filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase().trim()),
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.vote_average - a.vote_average;
      if (sortBy === "date")
        return new Date(b.release_date) - new Date(a.release_date);
      return b.popularity - a.popularity;
    });
  if (loading)
    return (
      <div className="py-5 px-7 bg-[#0F1117] h-dvh flex items-center justify-center">
        <span className="loading loading-dots w-16 text-white"></span>
      </div>
    );
  if (error)
    return (
      <div className="py-5 px-7 bg-[#0F1117] h-dvh flex items-center justify-center">
        <h2 className="text-red-400 text-xl">{error}</h2>
      </div>
    );

  return (
    <div className=" bg-[#0F1117] min-h-dvh p-2">
      <FilteredMovies
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <AllMovies
        key={search}
        filtered={filtered}
        favourites={favourites}
        toggleFavourite={toggleFavourite}
      />
    </div>
  );
};

export default Movies;
