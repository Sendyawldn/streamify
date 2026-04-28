import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import auth from './auth-helper';

const PrivateRoute = ({ children }) => {
  const location = useLocation();

  if (!auth.isAuthenticated()) {
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
