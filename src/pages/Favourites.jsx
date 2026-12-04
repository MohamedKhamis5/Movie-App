import MovieCard from "../components/MovieCard";
const Favourites = ({ error, loading, favourites, toggleFavourite }) => {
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
    <div className="bg-[#0F1117] min-h-dvh p-4 sm:p-7">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 xl:gap-12 justify-items-center items-center">
        {favourites.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            favourites={favourites}
            toggleFavourite={toggleFavourite}
          />
        ))}
      </div>
    </div>
  );
};

export default Favourites;
