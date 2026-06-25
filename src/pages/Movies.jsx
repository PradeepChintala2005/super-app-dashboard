import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { searchMovieByGenre } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import avatarImg from "../assets/avatar.png";
import "../styles/Movies.css";

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Complete high-fidelity mock database for all 8 genres
const MOCK_MOVIES = {
  Action: [
    { Title: "The Dark Knight", Year: "2008", imdbID: "tt0468569", Poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop" },
    { Title: "Inception", Year: "2010", imdbID: "tt1375666", Poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&auto=format&fit=crop" },
    { Title: "Mad Max: Fury Road", Year: "2015", imdbID: "tt1392190", Poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&auto=format&fit=crop" },
    { Title: "Gladiator", Year: "2000", imdbID: "tt0172495", Poster: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&auto=format&fit=crop" },
    { Title: "John Wick", Year: "2014", imdbID: "tt2911666", Poster: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=400&auto=format&fit=crop" }
  ],
  Comedy: [
    { Title: "The Hangover", Year: "2009", imdbID: "tt1119646", Poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&auto=format&fit=crop" },
    { Title: "Superbad", Year: "2007", imdbID: "tt0829482", Poster: "https://images.unsplash.com/photo-1601513525393-8393c5c67ae3?w=400&auto=format&fit=crop" },
    { Title: "Step Brothers", Year: "2008", imdbID: "tt0838209", Poster: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400&auto=format&fit=crop" },
    { Title: "Zombieland", Year: "2009", imdbID: "tt1156398", Poster: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&auto=format&fit=crop" },
    { Title: "Shaun of the Dead", Year: "2004", imdbID: "tt0365748", Poster: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=400&auto=format&fit=crop" }
  ],
  Drama: [
    { Title: "The Shawshank Redemption", Year: "1994", imdbID: "tt0111161", Poster: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400&auto=format&fit=crop" },
    { Title: "The Godfather", Year: "1972", imdbID: "tt0068646", Poster: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&auto=format&fit=crop" },
    { Title: "Pulp Fiction", Year: "1994", imdbID: "tt0110912", Poster: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=400&auto=format&fit=crop" },
    { Title: "Forrest Gump", Year: "1994", imdbID: "tt0109830", Poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop" },
    { Title: "Fight Club", Year: "1999", imdbID: "tt0137523", Poster: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&auto=format&fit=crop" }
  ],
  Music: [
    { Title: "La La Land", Year: "2016", imdbID: "tt3783958", Poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop" },
    { Title: "Whiplash", Year: "2014", imdbID: "tt2582802", Poster: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&auto=format&fit=crop" },
    { Title: "A Star Is Born", Year: "2018", imdbID: "tt1515091", Poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop" },
    { Title: "Bohemian Rhapsody", Year: "2018", imdbID: "tt0455475", Poster: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&auto=format&fit=crop" },
    { Title: "Rocketman", Year: "2019", imdbID: "tt1726887", Poster: "https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=400&auto=format&fit=crop" }
  ],
  Sports: [
    { Title: "Rush", Year: "2013", imdbID: "tt1907668", Poster: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=400&auto=format&fit=crop" },
    { Title: "Moneyball", Year: "2011", imdbID: "tt1210166", Poster: "https://images.unsplash.com/photo-1562074248-ab575b5b9a10?w=400&auto=format&fit=crop" },
    { Title: "Rocky", Year: "1976", imdbID: "tt0075148", Poster: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&auto=format&fit=crop" },
    { Title: "Ford v Ferrari", Year: "2019", imdbID: "tt3504262", Poster: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop" },
    { Title: "Coach Carter", Year: "2005", imdbID: "tt0393162", Poster: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&auto=format&fit=crop" }
  ],
  Thriller: [
    { Title: "Se7en", Year: "1995", imdbID: "tt0114369", Poster: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400&auto=format&fit=crop" },
    { Title: "The Silence of the Lambs", Year: "1991", imdbID: "tt0102926", Poster: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=400&auto=format&fit=crop" },
    { Title: "Shutter Island", Year: "2010", imdbID: "tt1130884", Poster: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400&auto=format&fit=crop" },
    { Title: "The Prestige", Year: "2006", imdbID: "tt0482571", Poster: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=400&auto=format&fit=crop" },
    { Title: "Prisoners", Year: "2013", imdbID: "tt1392214", Poster: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=400&auto=format&fit=crop" }
  ],
  Fantasy: [
    { Title: "Harry Potter and the Sorcerer's Stone", Year: "2001", imdbID: "tt0241527", Poster: "https://images.unsplash.com/photo-1547756536-cde3673fa2e5?w=400&auto=format&fit=crop" },
    { Title: "The Lord of the Rings: The Fellowship of the Ring", Year: "2001", imdbID: "tt0120737", Poster: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400&auto=format&fit=crop" },
    { Title: "The Chronicles of Narnia", Year: "2005", imdbID: "tt0363771", Poster: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&auto=format&fit=crop" },
    { Title: "Avatar", Year: "2009", imdbID: "tt0499549", Poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop" },
    { Title: "Pan's Labyrinth", Year: "2006", imdbID: "tt0457430", Poster: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&auto=format&fit=crop" }
  ],
  Romance: [
    { Title: "The Notebook", Year: "2004", imdbID: "tt0332280", Poster: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&auto=format&fit=crop" },
    { Title: "Titanic", Year: "1997", imdbID: "tt0120338", Poster: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&auto=format&fit=crop" },
    { Title: "Pride & Prejudice", Year: "2005", imdbID: "tt0414387", Poster: "https://images.unsplash.com/photo-1474552285827-ff443a6d45e9?w=400&auto=format&fit=crop" },
    { Title: "About Time", Year: "2013", imdbID: "tt2194499", Poster: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&auto=format&fit=crop" },
    { Title: "La La Land", Year: "2016", imdbID: "tt3783958", Poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop" }
  ]
};

// Genre mappings to OMDB search query terms
const GENRE_QUERIES = {
  Action: "Batman",
  Comedy: "Superbad",
  Drama: "Titanic",
  Music: "La La Land",
  Sports: "Sports",
  Thriller: "Thriller",
  Fantasy: "Harry Potter",
  Romance: "Romance"
};

const Movies = () => {
  const selectedCategories = useStore((state) => state.categories);
  const navigate = useNavigate();

  const [movieData, setMovieData] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchAllMovies = async () => {
      setLoading(true);

      if (!OMDB_API_KEY) {
        console.warn("OMDB API key not found. Using high-fidelity local catalog.");
        setMovieData(MOCK_MOVIES);
        setLoading(false);
        return;
      }

      const promises = selectedCategories.map(async (genre) => {
        const queryTerm = GENRE_QUERIES[genre] || genre;
        try {
          const results = await searchMovieByGenre(queryTerm, OMDB_API_KEY);
          // Return sliced results (5 movies maximum) mapped to the genre
          return {
            genre,
            movies: results.length > 0 ? results.slice(0, 5) : MOCK_MOVIES[genre] || [],
          };
        } catch (e) {
          console.error(`OMDB query failed for genre ${genre}, rendering fallbacks.`, e);
          return {
            genre,
            movies: MOCK_MOVIES[genre] || [],
          };
        }
      });

      const movieResults = await Promise.all(promises);

      if (isMounted) {
        const dataObj = {};
        movieResults.forEach((res) => {
          dataObj[res.genre] = res.movies;
        });
        setMovieData(dataObj);
        setLoading(false);
      }
    };

    if (selectedCategories.length > 0) {
      fetchAllMovies();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [selectedCategories]);

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  const handleCardClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  if (loading) {
    return (
      <div className="movies-container">
        {/* Skeleton Header */}
        <header className="movies-header">
          <div className="movies-logo-group">
            <span className="movies-logo">Super app</span>
            <span className="movies-subtitle">Entertainment recommendations</span>
          </div>
          <div className="movies-header-right">
            <button className="back-dashboard-btn" disabled>
              Back to Dashboard
            </button>
            <img src={avatarImg} alt="Profile" className="movies-header-avatar" />
          </div>
        </header>

        {/* Skeleton Rows */}
        <main className="movies-list-wrapper">
          {selectedCategories.map((genre) => (
            <div key={genre} className="movie-row skeleton-row">
              <div className="skeleton-title"></div>
              <div className="skeleton-cards">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="skeleton-card"></div>
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className="movies-container">
      {/* Top Header Row */}
      <header className="movies-header">
        <div className="movies-logo-group">
          <a href="/dashboard" className="movies-logo">Super app</a>
          <span className="movies-subtitle">Entertainment recommendations</span>
        </div>
        
        <div className="movies-header-right">
          <button onClick={handleBackToDashboard} className="back-dashboard-btn">
            Back to Dashboard
          </button>
          <img src={avatarImg} alt="Profile" className="movies-header-avatar" />
        </div>
      </header>

      {/* Movie categories list panel */}
      <main className="movies-list-wrapper">
        {selectedCategories.map((genre) => {
          const movies = movieData[genre] || MOCK_MOVIES[genre] || [];
          return (
            <div key={genre} className="movie-row">
              <h3 className="movie-row-title">{genre}</h3>
              <div className="movie-cards-scroll-container">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onClick={() => handleCardClick(movie)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </main>

      {/* Detailed overlay modal */}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Movies;
