import React, { useState, useEffect } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

const MOCK_NEWS = [
  {
    title: "Vite 5.0 Scaffolds the Modern Web with Extreme Speed",
    description: "Vite 5 is now out with improved performance, faster hot module replacement, and smaller bundle sizes, cementing its place as the modern frontend tooling standard for developers worldwide.",
    urlToImage: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600&auto=format&fit=crop",
    publishedAt: "2026-06-25T08:00:00Z",
    source: { name: "TechCrunch" }
  },
  {
    title: "Zustand Becomes State Management Standard for React Apps",
    description: "The lightweight state management library Zustand has surpassed Redux Toolkit in weekly npm downloads, owing to its simple hook-based API and excellent performance without boilerplate code.",
    urlToImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop",
    publishedAt: "2026-06-25T09:30:00Z",
    source: { name: "Dev.to" }
  },
  {
    title: "React 19 Server Components Release Out of the Box",
    description: "React 19 brings unified Server Components, actions support, new hooks like useFormStatus, and compiler optimizations that reduce the need for manual memoization in development.",
    urlToImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop",
    publishedAt: "2026-06-25T10:00:00Z",
    source: { name: "React Blog" }
  },
  {
    title: "OpenAI Announces Next-Gen Voice API Globally",
    description: "Developers can now build applications with ultra-low latency conversational audio utilizing the new advanced real-time voice API endpoints launched today in the portal.",
    urlToImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&auto=format&fit=crop",
    publishedAt: "2026-06-25T11:00:00Z",
    source: { name: "AI Tech Report" }
  }
];

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch News articles
  useEffect(() => {
    let isMounted = true;

    const getNews = async () => {
      setLoading(true);

      if (!NEWS_API_KEY) {
        console.warn("News API key not found. Using high-fidelity demo news articles.");
        setArticles(MOCK_NEWS);
        setLoading(false);
        return;
      }

      try {
        const data = await fetchTopHeadlines("general", NEWS_API_KEY);
        // Filter out articles without images or titles to keep visual aesthetics premium
        const filtered = data.filter((art) => art.title && art.urlToImage && art.description);
        
        if (isMounted) {
          if (filtered.length > 0) {
            setArticles(filtered);
          } else {
            setArticles(MOCK_NEWS);
          }
          setLoading(false);
        }
      } catch (err) {
        console.error("News fetch error, rendering fallback data.", err);
        if (isMounted) {
          setArticles(MOCK_NEWS);
          setLoading(false);
        }
      }
    };

    getNews();

    return () => {
      isMounted = false;
    };
  }, []);

  // 2-second auto-rotation interval
  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (loading) {
    return (
      <div className="widget-card widget-news loading-state">
        <p>Fetching latest news...</p>
      </div>
    );
  }

  const currentArticle = articles[currentIndex] || MOCK_NEWS[0];

  // Formatter for publication date
  const formatPublishDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }) + " | " + date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="widget-card widget-news-card">
      {/* Top Banner Image and Overlay Title */}
      <div className="news-banner-container">
        <img
          src={currentArticle.urlToImage}
          alt={currentArticle.title}
          className="news-banner-img"
          onError={(e) => {
            // Fallback image if source image fails to load
            e.target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&auto=format&fit=crop";
          }}
        />
        <div className="news-overlay-gradient"></div>
        <div className="news-title-overlay">
          <h3 className="news-headline">{currentArticle.title}</h3>
          <span className="news-published-date">
            {formatPublishDate(currentArticle.publishedAt)}
          </span>
        </div>
      </div>

      {/* Bottom Description Content */}
      <div className="news-body-content">
        <p className="news-description">{currentArticle.description}</p>
        <div className="news-source-footer">
          <span className="news-source-badge">
            Source: {currentArticle.source?.name || "Global News"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default NewsWidget;
