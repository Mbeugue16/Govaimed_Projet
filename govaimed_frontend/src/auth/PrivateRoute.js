import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAuthToken, isTokenValid, decodeToken } from '../api/endpoint';

/*
  PrivateRoute protège les pages selon les rôles
  allowedRoles = tableau des rôles autorisés
*/

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const token = getAuthToken();

  // Si pas de token ou token expiré
  if (!token || !isTokenValid(token)) {
    return <Navigate to="/login" replace />;
  }

  try {
    const payload = decodeToken(token);

    // 🔍 Vérification du rôle dans la console
    console.log("Rôle connecté :", payload.role);

    // Vérification des autorisations
    if (allowedRoles.length > 0 && !allowedRoles.includes(payload.role)) {

      const defaultRoute =
        payload.role === 'Patient'
          ? '/patient/dashboard'
          : payload.role === 'Medecin'
          ? '/medecin'
          : payload.role === 'Admin'
          ? '/admin'
          : payload.role === 'SuperAdmin'
          ? '/superadmin'
          : '/';

      return <Navigate to={defaultRoute} replace />;
    }

  } catch (error) {
    console.error('Erreur PrivateRoute :', error);
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;