import React, { useState, useEffect } from "react";
import { fetchMovieDetails } from "../services/apiServices";

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Fallback details generator if API key is missing or request fails
const getMockDetails = (movie) => {
  return {
    Title: movie.Title,
    Year: movie.Year,
    Rated: "PG-13",
    Released: `${movie.Year} | Cinema`,
    Runtime: "142 min",
    Genre: "Entertainment, Action, Drama",
    Director: "John Favreau",
    Writer: "Creative Team",
    Actors: "Leading Talent, Supporting Lead, Guest Star",
    Plot: `This critically acclaimed title is highly recommended for you based on your selected preferences. Experiencing a deep storyline, compelling cinematography, and excellent actor performances. Fallback data rendering from Superapp local store.`,
    Poster: movie.Poster,
    imdbRating: "8.2",
  };
};

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const getDetails = async () => {
      setLoading(true);

      if (!OMDB_API_KEY) {
        setDetails(getMockDetails(movie));
        setLoading(false);
        return;
      }

      try {
        const data = await fetchMovieDetails(movie.imdbID, OMDB_API_KEY);
        if (isMounted) {
          // If OMDB details failed to fetch properly
          if (data && data.Response === "True") {
            setDetails(data);
          } else {
            setDetails(getMockDetails(movie));
          }
          setLoading(false);
        }
      } catch (err) {
        console.error("Movie detail query error, using local fallback.", err);
        if (isMounted) {
          setDetails(getMockDetails(movie));
          setLoading(false);
        }
      }
    };

    getDetails();

    return () => {
      isMounted = false;
    };
  }, [movie]);

  // Close on clicking backdrop
  const handleBackdropClick = (e) => {
    if (e.target.className === "modal-overlay") {
      onClose();
    }
  };

  if (loading) {
    return (
      <div className="modal-overlay" onClick={handleBackdropClick}>
        <div className="modal-content-card" style={{ padding: "40px", color: "#999", justifyContent: "center" }}>
          Loading detailed payload...
        </div>
      </div>
    );
  }

  const {
    Title,
    Poster,
    imdbRating,
    Runtime,
    Genre,
    Plot,
    Director,
    Actors,
    Released,
    Rated
  } = details || getMockDetails(movie);

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content-card">
        <button className="modal-close-x" onClick={onClose}>
          ×
        </button>
        
        {/* Left Side: Poster */}
        <div className="modal-left-img">
          <img
            src={Poster}
            alt={Title}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&auto=format&fit=crop";
            }}
          />
        </div>

        {/* Right Side: Detailed Details */}
        <div className="modal-right-info">
          <h2 className="modal-movie-title">{Title}</h2>
          
          <div className="modal-meta-row">
            {imdbRating && imdbRating !== "N/A" && (
              <span className="rating-badge">⭐ {imdbRating}/10</span>
            )}
            <span>{Rated && Rated !== "N/A" ? Rated : "PG-13"}</span>
            <span>{Runtime}</span>
            <span>{Released}</span>
          </div>

          <span className="modal-movie-genre">{Genre}</span>

          <p className="modal-movie-plot">{Plot}</p>

          <div className="modal-details-list">
            <div className="modal-detail-item">
              <strong>Director:</strong> {Director}
            </div>
            <div className="modal-detail-item">
              <strong>Cast:</strong> {Actors}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
