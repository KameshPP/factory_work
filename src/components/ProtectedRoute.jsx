// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAppContext();

  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  if (role === "worker" && user.isVerified === false) return <Navigate to="/worker/form" />;
  return children;
};

export default ProtectedRoute;
