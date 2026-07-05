// src/pages/Composants/AssistantParametres.js
import React from 'react';
import PageTransition from '../../components/ui/PageTransition';

const AssistantParametres = () => {
  return (
    <PageTransition className="patient-page">
      <div className="patient-page-header">
        <h1>Paramètres</h1>
        <p>Ajustez les préférences de votre espace de travail Guichet</p>
      </div>

      <div className="profile-fields" style={{ display: 'grid', gap: '16px' }}>
        <div className="profile-field" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '16px' }}>
          <strong>Notifications du Bureau</strong>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Recevoir des alertes visuelles lorsqu'un nouveau patient s'enregistre ou s'il y a un retard.
          </span>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', fontSize: '0.9rem', cursor: 'pointer' }}>
            <input type="checkbox" defaultChecked /> Activer les alertes instantanées
          </label>
        </div>

        <div className="profile-field" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: '16px' }}>
          <strong>Rafraîchissement automatique</strong>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Intervalle de mise à jour automatique de la liste d'attente.
          </span>
          <select className="admin-input" style={{ marginTop: '10px', maxWidth: '200px' }} defaultValue="30">
            <option value="15">Toutes les 15 secondes</option>
            <option value="30">Toutes les 30 secondes</option>
            <option value="60">Chaque minute</option>
            <option value="0">Désactivé (manuel)</option>
          </select>
        </div>
      </div>
    </PageTransition>
  );
};

export default AssistantParametres;
export { AssistantParametres };
