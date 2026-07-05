// src/components/ui/EmptyState.js
import React from 'react';
import { FiInbox } from 'react-icons/fi';

/**
 * Composant réutilisable pour afficher un état vide.
 * @param {Object} props
 * @param {React.ComponentType} [props.icon] - Icône à afficher (par défaut FiInbox).
 * @param {string} [props.title] - Titre principal.
 * @param {string} [props.message] - Message d'explication.
 * @param {React.ReactNode} [props.action] - Élément d'action optionnel (ex: bouton de création).
 */
const EmptyState = ({ icon: Icon = FiInbox, title = 'Aucune donnée', message = 'Il n\'y a aucun élément à afficher pour le moment.', action }) => {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">
        <Icon size={48} aria-hidden="true" />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  );
};

export default EmptyState;
