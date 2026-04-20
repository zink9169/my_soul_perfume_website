import React, { use, useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import Login from "./components/Login";
import Profile from "./components/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthDebug from "./components/AuthDebug";
import { useThemeStore } from "./store/useThemeStore";
import { useAuthToken } from "./hooks/useAuthToken";
import { Toaster } from "react-hot-toast";

function App() {
  // Initialize theme store
  const { theme } = useThemeStore();
  
  // Initialize auth token management
  useAuthToken();

  // Apply theme to HTML element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-base-200 transition-colors duration-300">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/debug" element={<AuthDebug />} />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
      </Routes>

      <Toaster />
    </div>
  );
}

export default App;
