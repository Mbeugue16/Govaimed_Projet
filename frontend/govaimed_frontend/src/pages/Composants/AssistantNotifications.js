// src/pages/Composants/AssistantNotifications.js
import React from 'react';
import { FiBell, FiInfo } from 'react-icons/fi';
import PageTransition from '../../components/ui/PageTransition';

const AssistantNotifications = () => {
  return (
    <PageTransition className="patient-page">
      <div className="patient-page-header">
        <h1>Notifications</h1>
        <p>Suivez les dernières alertes et journaux de la plateforme hospitalière</p>
      </div>

      <ul className="panel-list" style={{ marginTop: '20px' }}>
        <li style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <FiBell size={20} style={{ color: 'var(--primary-color)' }} />
          <div>
            <strong>Mise à jour système GovAiMed V2</strong>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              La plateforme a été mise à jour avec de nouveaux composants et graphiques de performance.
            </span>
          </div>
        </li>
        <li style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <FiInfo size={20} style={{ color: 'var(--success-color)' }} />
          <div>
            <strong>Connexion sécurisée établie</strong>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Votre session a été authentifiée avec succès via jeton JWT.
            </span>
          </div>
        </li>
      </ul>
    </PageTransition>
  );
};

export default AssistantNotifications;
export { AssistantNotifications };
