import React from "react";
import { useNavigate } from "react-router-dom";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleBrowseMovies = () => {
    navigate("/movies");
  };

  return (
    <div className="dashboard-container">
      {/* Dashboard Top Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-logo">Super app</h1>
        <button onClick={handleBrowseMovies} className="browse-movies-btn">
          Browse Movies
        </button>
      </header>

      {/* Grid Layout containing widgets */}
      <main className="dashboard-grid">
        <UserProfileWidget />
        <WeatherWidget />
        <NotesWidget />
        <TimerWidget />
        <NewsWidget />
      </main>
    </div>
  );
};

export default Dashboard;
