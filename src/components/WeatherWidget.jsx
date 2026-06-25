import React, { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/apiServices";

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const MOCK_WEATHER = {
  name: "Visakhapatnam (Demo)",
  main: {
    temp: 29.5,
    pressure: 1008,
    humidity: 84,
  },
  wind: {
    speed: 4.8,
  },
  weather: [
    {
      main: "Clouds",
      description: "scattered clouds",
      icon: "03d",
    },
  ],
};

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const getWeather = async () => {
      setLoading(true);
      setError(null);

      if (!WEATHER_API_KEY) {
        setWeather(MOCK_WEATHER);
        setLoading(false);
        return;
      }

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            if (!isMounted) return;
            const { latitude, longitude } = position.coords;
            try {
              const data = await fetchCurrentWeather(null, latitude, longitude, WEATHER_API_KEY);
              if (isMounted) {
                setWeather(data);
                setLoading(false);
              }
            } catch (err) {
              if (isMounted) {
                fetchFallbackCity();
              }
            }
          },
          (geoErr) => {
            fetchFallbackCity();
          }
        );
      } else {
        fetchFallbackCity();
      }
    };

    const fetchFallbackCity = async () => {
      try {
        const data = await fetchCurrentWeather("Visakhapatnam", null, null, WEATHER_API_KEY);
        if (isMounted) {
          setWeather(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setWeather(MOCK_WEATHER);
          setLoading(false);
        }
      }
    };

    getWeather();

    return () => {
      isMounted = false;
    };
  }, []);

  const formatDate = (date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${String(hours).padStart(2, "0")}:${minutes}:${seconds} ${ampm}`;
  };

  if (loading) {
    return (
      <div className="widget-card widget-weather loading-state">
        <p>Loading weather updates...</p>
      </div>
    );
  }

  const temp = Math.round(weather?.main?.temp || 0);
  const pressure = weather?.main?.pressure || 0;
  const humidity = weather?.main?.humidity || 0;
  const windSpeed = weather?.wind?.speed || 0;
  const condition = weather?.weather?.[0]?.main || "Sunny";
  const iconCode = weather?.weather?.[0]?.icon || "01d";
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  const locationName = weather?.name || "Visakhapatnam";

  return (
    <div className="widget-card widget-weather-card">
      <div className="weather-header-bar">
        <span className="weather-date">{formatDate(currentTime)}</span>
        <span className="weather-time">{formatTime(currentTime)}</span>
      </div>

      <div className="weather-body-content">
        <div className="weather-main-details">
          <img src={iconUrl} alt={condition} className="weather-icon-img" />
          <div className="weather-text-group">
            <span className="weather-condition-text">{condition}</span>
            <span className="weather-location-text">{locationName}</span>
          </div>
        </div>

        <div className="weather-divider"></div>

        <div className="weather-temp-display">
          <span className="weather-temp-value">{temp}°C</span>
          <div className="weather-metrics-grid">
            <div className="weather-metric-item">
              <span className="metric-icon">🌪️</span>
              <div className="metric-text-group">
                <span className="metric-val">{windSpeed} km/h</span>
                <span className="metric-lbl">Wind</span>
              </div>
            </div>
            <div className="weather-metric-item">
              <span className="metric-icon">💧</span>
              <div className="metric-text-group">
                <span className="metric-val">{humidity}%</span>
                <span className="metric-lbl">Humidity</span>
              </div>
            </div>
            <div className="weather-metric-item">
              <span className="metric-icon">🌡️</span>
              <div className="metric-text-group">
                <span className="metric-val">{pressure} mb</span>
                <span className="metric-lbl">Pressure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
