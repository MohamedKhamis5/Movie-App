import { Link, useParams } from "react-router";
import { IoChevronBack } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";

const MovieDetails = ({ error, allMovies, loading }) => {
  const { id } = useParams();
  const movie = allMovies?.find((m) => String(m.id) === String(id));
  if (loading)
    return (
      <div className="py-5 px-7 bg-[#0F1117] h-dvh flex items-center justify-center">
        <span className="loading loading-dots w-16 text-white"></span>
      </div>
    );
  if (error)
    return (
      <div className="py-5 px-7 bg-[#0F1117] h-dvh flex items-center justify-center">
        <h2 className="text-[#F5C518] text-xl">{error}</h2>
      </div>
    );
  return (
    <div className="bg-[#0F1117] min-h-dvh">
      <div className="relative min-h-224 sm:min-h-200 md:min-h-149">
        <img
          src={`https://image.tmdb.org/t/p/w1280${movie?.backdrop_path}`}
          alt={`${movie?.title}`}
          className="w-full h-full min-h-224 sm:min-h-200 md:h-149 object-cover opacity-40"
        />
        <div className="absolute inset-x-0 top-6 sm:top-10 md:top-[15%] px-4 sm:px-7 md:px-[5%]">
          <Link to={"/movies"} className="flex items-center gap-2 text-gray-300">
            <IoChevronBack /> Back to Movies
          </Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 lg:gap-20">
            <img
              src={`https://image.tmdb.org/t/p/w1280${movie?.poster_path}`}
              alt={`${movie?.title}`}
              className="w-52 sm:w-64 md:w-70 h-auto aspect-2/3 object-cover mt-6 md:mt-13 rounded-md shadow-lg shadow-gray-200 shrink-0"
            />
            <div className="flex flex-col gap-3 sm:gap-4 mt-2 md:mt-13 max-w-2xl">
              <h1 className="text-white text-2xl sm:text-3xl tracking-wide font-bold">{movie?.title}</h1>
              <p className="text-gray-300"> <span className="font-semibold text-white ml-1">Date : </span> {movie?.release_date}</p>
              <div className="p-2 text-center bg-[#F5C518] rounded-xl text-black w-fit font-semibold flex items-center gap-2"><FaStar size={15} /> {movie?.vote_average} / 10</div>
              <h2 className="font-semibold text-white tracking-wide text-xl">Overview</h2>
              <p className="text-gray-400 w-full max-w-prose text-sm sm:text-base">{movie?.overview}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
