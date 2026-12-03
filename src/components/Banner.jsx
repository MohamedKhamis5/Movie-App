import { Link } from "react-router";
const Banner = ({movies}) => {
    const featured=movies[1]
  return (
    <div className="main relative">
      <img
        src={`https://image.tmdb.org/t/p/w1280${featured?.backdrop_path}`}
        alt={`${featured?.title}`}
        className="w-full h-96 md:h-165 object-cover opacity-50"
      />
      <div className="absolute bottom-0 left-0 w-full max-w-xl p-5 sm:p-8 md:p-14 flex flex-col gap-2 sm:gap-3">
        <h1 className="font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-wider">
          {featured?.title}
        </h1>
        <p className="font-semibold text-white text-sm sm:text-base">
          ⭐ {featured?.vote_average} / 10
        </p>
        <p className="text-[#A0A6B5] font-medium text-sm sm:text-base max-w-md">{featured?.overview}</p>
        <Link
          to={`/movie-details/${featured?.id}`}
          className="bg-[#F5C518] text-black w-fit px-4 py-2.5 sm:p-3 text-sm sm:text-base font-semibold rounded-xl"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default Banner;
