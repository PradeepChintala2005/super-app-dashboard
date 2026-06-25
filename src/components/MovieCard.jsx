import React from "react";

const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="movie-card" onClick={onClick}>
      <div className="movie-poster-wrapper">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="movie-poster-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&auto=format&fit=crop";
          }}
        />
      </div>
      <div className="movie-card-info">
        <h4 className="movie-card-title">{movie.Title}</h4>
        <span className="movie-card-year">{movie.Year}</span>
      </div>
    </div>
  );
};

export default MovieCard;
