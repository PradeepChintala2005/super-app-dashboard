import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import "../styles/Categories.css";

// SVG Icons for genres
const ActionIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const ComedyIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2" />
    <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2" />
  </svg>
);

const DramaIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="M8 15h8M8 9h2M14 9h2" />
  </svg>
);

const MusicIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);

const SportsIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <circle cx="12" cy="12" r="10" />
    <path d="M6 12A6 6 0 0 1 12 6M12 18a6 6 0 0 1 6-6" />
  </svg>
);

const ThrillerIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
  </svg>
);

const FantasyIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const RomanceIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="category-card-image">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const GENRES = [
  { id: "action", name: "Action", icon: ActionIcon },
  { id: "comedy", name: "Comedy", icon: ComedyIcon },
  { id: "drama", name: "Drama", icon: DramaIcon },
  { id: "music", name: "Music", icon: MusicIcon },
  { id: "sports", name: "Sports", icon: SportsIcon },
  { id: "thriller", name: "Thriller", icon: ThrillerIcon },
  { id: "fantasy", name: "Fantasy", icon: FantasyIcon },
  { id: "romance", name: "Romance", icon: RomanceIcon },
];

const Categories = () => {
  const selectedCategories = useStore((state) => state.categories);
  const setCategories = useStore((state) => state.setCategories);
  const navigate = useNavigate();

  const handleCardClick = (categoryName) => {
    if (selectedCategories.includes(categoryName)) {
      setCategories(selectedCategories.filter((cat) => cat !== categoryName));
    } else {
      setCategories([...selectedCategories, categoryName]);
    }
  };

  const handleRemoveChip = (categoryName) => {
    setCategories(selectedCategories.filter((cat) => cat !== categoryName));
  };

  const handleContinue = () => {
    if (selectedCategories.length >= 3) {
      navigate("/dashboard");
    }
  };

  const isMinRequirementMet = selectedCategories.length >= 3;

  return (
    <div className="categories-container">
      {/* Left Pane */}
      <div className="categories-left-pane">
        <div className="categories-header">
          <h1 className="categories-logo">Super app</h1>
          <h2 className="categories-title">Choose your entertainment categories</h2>
        </div>

        <div className="selected-chips-container">
          {selectedCategories.map((cat) => (
            <div key={cat} className="category-chip">
              <span>{cat}</span>
              <span className="category-chip-remove" onClick={() => handleRemoveChip(cat)}>
                ×
              </span>
            </div>
          ))}
        </div>

        <div>
          {!isMinRequirementMet && (
            <div className="categories-warning">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>Minimum 3 categories required</span>
            </div>
          )}

          <button
            onClick={handleContinue}
            disabled={!isMinRequirementMet}
            className="categories-next-btn"
          >
            Next Page
          </button>
        </div>
      </div>

      {/* Right Pane - Cards Grid */}
      <div className="categories-right-pane">
        {GENRES.map((genre) => {
          const isSelected = selectedCategories.includes(genre.name);
          const Icon = genre.icon;
          return (
            <div
              key={genre.id}
              onClick={() => handleCardClick(genre.name)}
              className={`category-card ${genre.id} ${isSelected ? "selected" : ""}`}
            >
              <h3 className="category-card-title">{genre.name}</h3>
              <Icon />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
