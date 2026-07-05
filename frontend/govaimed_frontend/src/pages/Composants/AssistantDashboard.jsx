// src/pages/Composants/AssistantDashboard.jsx
import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import PageTransition from '../../components/ui/PageTransition';
import '../../Styles/PatientApp.css'; // Réutilise le style de base d'application interne

/**
 * Composant Layout pour l'espace Assistant/Guichet.
 * Gère le fil d'Ariane et le bouton de retour au dashboard principal.
 */
const AssistantDashboard = () => {
  const location = useLocation();
  const isHome =
    location.pathname === '/assistant/dashboard' ||
    location.pathname === '/assistant/dashboard/';

  return (
    <div className="patient-app assistant-app">
      <div className="patient-app-inner">
        {!isHome && (
          <PageTransition>
            <Link to="/assistant/dashboard" className="patient-back-link">
              <FiArrowLeft aria-hidden="true" /> Retour au tableau de bord
            </Link>
          </PageTransition>
        )}
        <Outlet />
      </div>
    </div>
  );
};

export default AssistantDashboard;
export { AssistantDashboard };
