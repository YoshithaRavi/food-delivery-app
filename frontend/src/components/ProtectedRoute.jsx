import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useContext(UserContext);

  // If completely unauthenticated, redirect to login
  if (!user || !user.role) {
    return <Navigate to="/login" replace />;
  }

  // If trying to access owner route but logged in as customer
  if (allowedRole === 'owner' && user.role !== 'owner') {
    return <Navigate to="/" replace />;
  }

  // If trying to access customer route but logged in as owner
  if (allowedRole === 'customer' && user.role !== 'customer') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
