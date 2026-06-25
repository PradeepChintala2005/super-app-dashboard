# The Super App - Personalized Dashboard

A multi-feature React application that combines user registration, interest selection, and a personalized dashboard with widgets for weather, news, notes, countdown timers, and movie recommendations.

---

## Project Overview

The objective of this project is to build "The Super App", consolidating daily utilities (weather updates, news headlines, a countdown timer, persistent notes) and entertainment recommendations into a single, cohesive interface.

---

## Features

- **Registration Form**: Split-pane view with form validations for Name (letters only), Username (no spaces, alphanumeric), Email, and Mobile number (exactly 10 digits).
- **Category Selection**: Grid of cards to pick favorite genres. Requires selecting at least 3 categories to proceed.
- **Personalized Dashboard**:
  - **User Profile**: Displays user credentials and selected categories.
  - **Weather**: Fetches current weather info using geolocation coordinates, with a fallback to *Visakhapatnam*.
  - **Notes**: Simple notepad that auto-saves content to local storage.
  - **Countdown Timer**: Timer with Start, Pause, Resume, and Reset functionality, including visual indicators when time expires.
  - **News**: Displays headlines in a rotating slideshow changing every 2 seconds.
- **Movie Recommendations**: Lists movies from the OMDB API based on the user's chosen categories.
- **Movie Details Modal**: Opens a modal showing detailed description, rating, runtime, and cast of the selected movie.

---

## Tech Stack

- **Frontend Library**: React (Vite template)
- **State Management**: Zustand
- **Routing**: React Router DOM (v6)
- **API Fetching**: Axios
- **Styling**: Vanilla CSS with CSS custom variables

---

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd super-app
   ```

2. **Install packages**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_WEATHER_API_KEY=your_openweathermap_key
   VITE_NEWS_API_KEY=your_newsapi_key
   VITE_OMDB_API_KEY=your_omdb_key
   ```
   *Note: If API keys are missing, the app displays sample data.*

4. **Run the local dev server**:
   ```bash
   npm run dev
   ```

---

## Folder Structure

```
src/
  assets/
    avatar.png          # Profile image
    register_bg.png     # Background image
  components/
    MovieCard.jsx
    MovieModal.jsx
    NewsWidget.jsx
    NotesWidget.jsx
    TimerWidget.jsx
    UserProfileWidget.jsx
    WeatherWidget.jsx
  pages/
    Categories.jsx
    Dashboard.jsx
    Movies.jsx
    Register.jsx
  services/
    apiServices.js      # Axios API clients
  store/
    useStore.js         # Zustand global state
  routes/
    AppRoutes.jsx       # Protected route guards
  App.css
  App.jsx
  index.css           # Resets and theme variables
  main.jsx
```

---

## Environment Variables

The project requires the following keys in a `.env` file to fetch live data:
- `VITE_WEATHER_API_KEY`: OpenWeatherMap API Key.
- `VITE_NEWS_API_KEY`: NewsAPI Key.
- `VITE_OMDB_API_KEY`: OMDB API Key.

---

## Future Improvements

- Add options to change the user's categories directly from the dashboard.
- Support location search in the weather widget if geolocation is blocked.
- Expand movie listings with lazy-loading and search functionality.
