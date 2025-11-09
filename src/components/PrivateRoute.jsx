// src/components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import React from "react";
export default function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("loggedIn");

  return isLoggedIn ? children : <Navigate to="/login" replace />;
}
