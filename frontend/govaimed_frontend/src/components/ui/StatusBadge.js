// src/components/ui/StatusBadge.js
import React from 'react';

/**
 * Composant badge de statut standardisé.
 * Mappe des libellés de statut vers des styles harmonisés.
 * @param {Object} props
 * @param {string} props.status - Valeur brute du statut (ex: 'EN_ATTENTE', 'TERMINE', 'ACTIF').
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const StatusBadge = ({ status, className = '' }) => {
  if (!status) return null;

  // Normalisation du statut
  const cleanStatus = status.trim().toUpperCase();

  // Mapping des statuts vers des libellés conviviaux en français
  const labels = {
    EN_ATTENTE: 'En attente',
    PROPOSE: 'Proposé',
    EN_COURS: 'En cours',
    TERMINE: 'Terminé',
    ANNULE: 'Annulé',
    ACTIF: 'Actif',
    INACTIF: 'Inactif',
  };

  // Mapping des classes CSS associées à chaque statut
  const classes = {
    EN_ATTENTE: 'badge-waiting',
    PROPOSE: 'badge-proposed',
    EN_COURS: 'badge-ongoing',
    TERMINE: 'badge-completed',
    ANNULE: 'badge-cancelled',
    ACTIF: 'badge-active',
    INACTIF: 'badge-inactive',
  };

  const label = labels[cleanStatus] || status;
  const statusClass = classes[cleanStatus] || 'badge-default';

  return (
    <span className={`status-badge ${statusClass} ${className}`}>
      {label}
    </span>
  );
};

export default StatusBadge;
