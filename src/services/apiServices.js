import axios from "axios";

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

// Fetch current weather using coordinates or city name
export const fetchCurrentWeather = async (city, lat = null, lon = null, apiKey) => {
  if (!apiKey) {
    throw new Error("Missing OpenWeatherMap API Key");
  }

  try {
    let url = "";
    if (lat !== null && lon !== null) {
      url = `/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    } else {
      url = `/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    }
    const response = await weatherClient.get(url);
    return response.data;
  } catch (error) {
    console.error("Weather service failure:", error);
    throw error;
  }
};

// Fetch news headlines by category
export const fetchTopHeadlines = async (category = "general", apiKey) => {
  if (!apiKey) {
    throw new Error("Missing NewsAPI Key");
  }

  try {
    const response = await newsClient.get(
      `/top-headlines?category=${category}&language=en&apiKey=${apiKey}`
    );
    return response.data.articles || [];
  } catch (error) {
    console.error("News service failure:", error);
    throw error;
  }
};

// Search movies list by category query
export const searchMovieByGenre = async (query, apiKey) => {
  if (!apiKey) {
    throw new Error("Missing OMDB API Key");
  }

  try {
    const response = await movieClient.get(`/?s=${encodeURIComponent(query)}&type=movie&apikey=${apiKey}`);
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie query service failure:", error);
    throw error;
  }
};

// Fetch full movie details by imdbID
export const fetchMovieDetails = async (imdbID, apiKey) => {
  if (!apiKey) {
    throw new Error("Missing OMDB API Key");
  }

  try {
    const response = await movieClient.get(`/?i=${imdbID}&plot=full&apikey=${apiKey}`);
    return response.data;
  } catch (error) {
    console.error("Movie detail query error:", error);
    throw error;
  }
};
