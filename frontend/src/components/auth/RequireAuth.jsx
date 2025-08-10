import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth'; // 🔁 custom hook

export default function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Not logged in: redirect to login with "returnTo"
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
