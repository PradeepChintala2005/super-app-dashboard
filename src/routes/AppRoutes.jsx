import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";

// Guard component to prevent direct access to pages out-of-order
const ProtectedRoute = ({ children, requireCategories = false }) => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);

  // Check if registration was completed successfully
  const isRegistered = user.name.trim() && user.username.trim() && user.email.trim() && user.mobile.trim();

  if (!isRegistered) {
    return <Navigate to="/" replace />;
  }

  // Check if at least 3 categories are selected for dashboard / movie recommendations
  if (requireCategories && categories.length < 3) {
    return <Navigate to="/categories" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requireCategories={true}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/movies"
        element={
          <ProtectedRoute requireCategories={true}>
            <Movies />
          </ProtectedRoute>
        }
      />
      {/* Fallback to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
