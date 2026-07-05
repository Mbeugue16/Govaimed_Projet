// src/components/ui/InfoCard.js
import React from 'react';

/**
 * Composant de carte d'information structurée sous forme de clé/valeur.
 * @param {Object} props
 * @param {string} props.title - Titre de la carte.
 * @param {Array<{label: string, value: React.ReactNode}>} props.items - Liste des éléments clé/valeur.
 * @param {React.ComponentType} [props.icon] - Icône affichée dans le titre.
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const InfoCard = ({ title, items = [], icon: Icon, className = '' }) => {
  return (
    <div className={`info-card ${className}`}>
      <div className="info-card-header">
        {Icon && <Icon className="info-card-title-icon" aria-hidden="true" />}
        <h3>{title}</h3>
      </div>
      <div className="info-card-body">
        <dl className="info-card-list">
          {items.map((item, index) => (
            <div key={`${item.label}-${index}`} className="info-card-item">
              <dt className="info-card-label">{item.label}</dt>
              <dd className="info-card-value">{item.value !== undefined && item.value !== null ? item.value : '—'}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default InfoCard;
export { InfoCard };
