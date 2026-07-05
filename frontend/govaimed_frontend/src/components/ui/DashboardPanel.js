// src/components/ui/DashboardPanel.js
import React from 'react';

/**
 * Composant de panneau structuré pour regrouper des modules ou des tableaux.
 * @param {Object} props
 * @param {string} props.title - Titre du panneau.
 * @param {React.ComponentType} [props.icon] - Icône affichée à côté du titre.
 * @param {React.ReactNode} [props.actions] - Éléments d'actions (ex: boutons) à droite du titre.
 * @param {React.ReactNode} props.children - Contenu du panneau.
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const DashboardPanel = ({ title, icon: Icon, actions, children, className = '' }) => {
  return (
    <section className={`dashboard-panel ${className}`}>
      <div className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">
          {Icon && <Icon className="panel-title-icon" aria-hidden="true" />}
          {title}
        </h2>
        {actions && <div className="dashboard-panel-actions">{actions}</div>}
      </div>
      <div className="dashboard-panel-body">
        {children}
      </div>
    </section>
  );
};

export default DashboardPanel;
