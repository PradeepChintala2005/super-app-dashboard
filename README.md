# The Super App - Personalized Dashboard & Entertainment Hub

A modular, multi-feature React web application built with **React**, **Vite**, **Zustand**, and **Vanilla CSS**. This dashboard combines registration form validation, interest category customization, live weather metrics, active news rotations, memo widgets, countdown timers, and personalized movie recommendations.

---

## 🚀 Key Features

1. **Authentication & Registration**: Split-pane registration view enforcing strict regex validations on Name, Username, Email, and Mobile number.
2. **Category Customization Grid**: Selection dashboard displaying custom-colored cards with interactive scaling. Prevents progression to downstream features until at least 3 categories are chosen.
3. **Super Dashboard**: A modular CSS Grid panel coordinating:
   - **User Profile**: Registered credentials and category tags.
   - **Weather Widget**: Real-time geolocation coordinate checks (or Visakhapatnam fallback) querying OpenWeatherMap.
   - **Notes Widget**: Persistent quick memos using `localStorage` auto-save.
   - **Timer Widget**: Interactive hours/minutes/seconds countdown with visual alarm flashes and tone buzzy sounds using the Web Audio API.
   - **News Widget**: Self-rotating card showing articles cycling every 2 seconds.
4. **Movie Discovery Rows**: Fetches matching films from OMDB API based on categories and displays detailed plot, ratings, and cast members inside overlays.
5. **Responsive Stacking**: Fluid desktop-first media query rules ensuring gorgeous layouts on smartphones and tablets.

---

## 📂 Project Architecture

```
super-app/
├── public/
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── avatar.png          # Generated profile picture asset
│   │   └── register_bg.png     # Generated registration art panel
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieModal.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   ├── UserProfileWidget.jsx
│   │   └── WeatherWidget.jsx
│   ├── pages/
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Movies.jsx
│   │   └── Register.jsx
│   ├── services/
│   │   └── apiServices.js      # Axios clients for Weather, News, and Movies
│   ├── store/
│   │   └── useStore.js         # Zustand global state with local storage sync
│   ├── routes/
│   │   └── AppRoutes.jsx       # protected routing and redirection logic
│   ├── App.css
│   ├── App.jsx
│   ├── index.css               # Global theme variables, fonts, and resets
│   └── main.jsx
├── .env.example
├── package.json
└── README.md
```

---

## 🛠️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- npm or yarn package managers

### Steps

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd super-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your API keys to the `.env` file:
   ```env
   VITE_WEATHER_API_KEY=your_openweathermap_api_key
   VITE_NEWS_API_KEY=your_newsapi_api_key
   VITE_OMDB_API_KEY=your_omdb_api_key
   ```
   *Note: If no API keys are provided, the application automatically handles them gracefully by loading premium fallback dataset mocks, making it immediately reviewable!*

4. **Run the local dev server**:
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173`.

5. **Build the production bundle**:
   ```bash
   npm run build
   ```

---

## 📄 Analysis & Technical Design Decisions

- **State Management (Zustand)**: Chosen over Redux Toolkit for its lightweight nature, ease of hook subscription, and lack of boilerplate. Integrates state tracking directly with `localStorage` updates so that user details, notes, and genres are never lost on reload.
- **Vanilla CSS Scoped Scaffolding**: Avoided Tailwind CSS dependencies to preserve standard, readable code, and ensure maximum design control. CSS variables (custom properties) in `index.css` govern standard colors, margins, and active glow effects globally.
- **Route Protections**: Implemented a higher-order wrapper routing component (`ProtectedRoute.jsx`) that enforces progress milestones, preventing deep link access to `/dashboard` or `/movies` unless user credentials and minimum interest criteria are met.
- **Robust Geolocation & API Fallbacks**: Leveraged browser geolocation query interfaces for instant weather coordinate lookup, falling back to a city-name query for `Visakhapatnam` if block permissions are denied. If keys are missing, high-fidelity mock data loads seamlessly.
