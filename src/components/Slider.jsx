import MovieCard from "./MovieCard";
import { useState } from "react";
import { IoMdArrowForward, IoMdArrowBack } from "react-icons/io";
const Slider = ({ movies, type, favourites, toggleFavourite }) => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleMovies = movies.slice(startIndex, startIndex + 4);
  return (
    <>
      <h1 className="font-bold px-4 sm:px-7 text-xl sm:text-2xl text-white mt-2">{type}</h1>
      <div className="flex items-center justify-center gap-1 sm:gap-3 px-2 sm:px-4">
        <button
          onClick={() => setStartIndex((index) => Math.max(0, index - 4))}
          disabled={startIndex === 0}
          aria-label="Previous movies"
          className="text-white disabled:opacity-30 shrink-0 p-1 cursor-pointer"
        >
          <IoMdArrowBack size={25} />
        </button>
        <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 xl:gap-12 px-2 sm:px-7 mt-4 w-full">
          {visibleMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          ))}
        </div>
        <button
          onClick={() => setStartIndex((index) => index + 4)}
          disabled={startIndex + 4 >= movies.length}
          aria-label="Next movies"
          className="text-white disabled:opacity-30 shrink-0 p-1 cursor-pointer"
        >
          <IoMdArrowForward size={25} />
        </button>
      </div>
    </>
  );
};

export default Slider;
