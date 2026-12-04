import { Route, Routes } from "react-router";
import Header from "./layout/Header";
import Home from "./pages/Home";
import Footer from "./layout/Footer";
import { useState, useEffect } from "react";
import tmdb from "../src/api/tmdb";
import Movies from "./pages/Movies";
import Favourites from "./pages/Favourites";
import MovieDetails from "./pages/MovieDetails";
import NotFound from "./pages/NotFound";
const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);
  const [tmovies, setTmovies] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites") || "[]");
  });
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);
  const toggleFavourite = (movie) => {
    setFavourites((current) =>
      current.some((item) => item.id === movie.id)
        ? current.filter((item) => item.id !== movie.id)
        : [...current, movie],
    );
  };
  useEffect(() => {
    async function getMovies() {
      try {
        setLoading(true);
        const response = await tmdb.get("/movie/popular");
        const response2 = await tmdb.get("/movie/now_playing");
        const response3 = await tmdb.get("/movie/top_rated");
        setMovies(response.data.results);
        setTmovies(response2.data.results);
        setTopMovies(response3.data.results);
      } catch (error) {
        console.log(error);

        setError("Failed to load movies");
      } finally {
        setLoading(false);
      }
    }
    getMovies();
  }, []);
  const allMovies = [
    ...new Map(
      [...movies, ...tmovies, ...topMovies].map((m) => [m.id, m]),
    ).values(),
  ];
  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              error={error}
              movies={movies}
              tmovies={tmovies}
              loading={loading}
              topMovies={topMovies}
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />
        <Route
          path="/movies"
          element={
            <Movies
              error={error}
              allMovies={allMovies}
              loading={loading}
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />
        <Route
          path="/favourites"
          element={
            <Favourites
              error={error}
              loading={loading}
              favourites={favourites}
              toggleFavourite={toggleFavourite}
            />
          }
        />
        <Route
          path="/movie-details/:id"
          element={
            <MovieDetails
              error={error}
              allMovies={allMovies}
              loading={loading}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
