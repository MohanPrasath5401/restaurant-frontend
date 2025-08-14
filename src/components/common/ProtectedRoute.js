// frontend/src/components/common/ProtectedRoute.js

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext'; // We use the hook to get the true auth state

const ProtectedRoute = () => {
  // Get the real-time user object and loading status from our AuthContext
  const { user, loading } = useAuth();

  // 1. While the AuthContext is fetching the user profile, show a loading message.
  // This prevents the user from being momentarily redirected to /login if they refresh a protected page.
  if (loading) {
    return <div>Loading...</div>; // Or a more sophisticated spinner component
  }

  // 2. After loading is complete, we check if a valid user object exists.
  // If 'user' exists, it means their token was successfully verified by the backend.
  // The <Outlet /> renders the actual protected component (e.g., ProfilePage).
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;