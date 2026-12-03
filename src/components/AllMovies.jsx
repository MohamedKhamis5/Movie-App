import MovieCard from "./MovieCard";
import { useState } from "react";
const AllMovies = ({ filtered, favourites, toggleFavourite }) => {
  const [visibleCount, setVisibleCount] = useState(8);
  const handleView = () => {
    setVisibleCount((visibleCount) => visibleCount + 8);
  };

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 xl:gap-12 px-4 sm:px-7 w-full">
        {visible.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            favourites={favourites}
            toggleFavourite={toggleFavourite}
          />
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          className={`bg-[#1C202B] border border-gray-50 text-white cursor-pointer px-6 py-3 rounded-xl`}
          onClick={handleView}
        >
          Load More
        </button>
      )}
    </div>
  );
};

export default AllMovies;
