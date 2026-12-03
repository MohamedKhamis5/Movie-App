import { CiHeart } from "react-icons/ci";
import { Link } from "react-router";
const MovieCard = ({ movie, toggleFavourite,favourites=[] }) => {
  const isFavourite = favourites.some((item) => item.id === movie.id);
  return (
    <Link to={`/movie-details/${movie.id}`} className="w-full max-w-64 sm:w-60">
      <div className="w-full rounded-md bg-[#1C202B] relative pb-2 overflow-hidden">
        <img
          src={`https://image.tmdb.org/t/p/w1280${movie.poster_path}`}
          alt={`${movie.title}`}
          className="w-full h-auto object-cover"
        />
        <span className="absolute top-0 right-0 p-2 bg-black cursor-pointer  rounded-full">
          <CiHeart
            color={isFavourite ? "#ef4444" : "white"}
            size={25}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              toggleFavourite(movie);
            }}
          />
        </span>
        <p className="text-white font-bold mt-2 ml-2">{movie.title}</p>
        <p className="font-semibold text-white ml-2 ">
          ⭐ {movie.vote_average} / 10
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;
