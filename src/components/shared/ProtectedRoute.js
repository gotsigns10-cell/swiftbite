import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ children, allowedRole }) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    // Redirect to the correct dashboard based on actual role
    const rolePaths = { customer: "/customer", vendor: "/vendor", admin: "/admin" };
    return <Navigate to={rolePaths[user.role] || "/login"} replace />;
  }

  return children;
}
