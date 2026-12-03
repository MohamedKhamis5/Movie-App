import Banner from "../components/Banner";
import Slider from "../components/Slider";
const Home = ({
  loading,
  error,
  movies,
  tmovies,
  topMovies,
  favourites,
  toggleFavourite,
}) => {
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
    <div className=" bg-[#0F1117] min-h-dvh ">
      <Banner movies={movies} />
      <div className="flex flex-col gap-5 pb-6">
        <Slider
          movies={movies}
          favourites={favourites}
          toggleFavourite={toggleFavourite}
          type={"Popular Movies"}
        />
        <Slider
          movies={tmovies}
          favourites={favourites}
          toggleFavourite={toggleFavourite}
          type={"Trending Movies"}
        />
        <Slider
          movies={topMovies}
          favourites={favourites}
          toggleFavourite={toggleFavourite}
          type={"Top Movies"}
        />
      </div>
    </div>
  );
};

export default Home;
