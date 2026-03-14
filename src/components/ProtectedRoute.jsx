import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const location = useLocation();
  
  // In a real app, use Context or Redux to get this
  const token = localStorage.getItem('authToken');
  const userRole = localStorage.getItem('userRole');

  // 1. Check if user is logged in
  if (!token) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // 2. Check if user has the correct role
  // We wrap allowedRoles in an array to handle single or multiple permitted roles
  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  if (!rolesArray.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 3. Access Granted
  return children;
};

export default ProtectedRoute;