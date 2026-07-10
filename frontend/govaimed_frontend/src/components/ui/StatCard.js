// src/components/ui/StatCard.js
import React from 'react';
import { motion } from 'framer-motion';

/**
 * Composant de carte statistique réutilisable.
 * @param {Object} props
 * @param {React.ComponentType} props.icon - Icône React Icons à afficher.
 * @param {string|number} props.value - Valeur de la statistique.
 * @param {string} props.label - Libellé/description de la statistique.
 * @param {boolean} [props.yellow] - Applique une variante de style jaune/or (spécifique à GovAiMed).
 * @param {string} [props.trend] - Indication de tendance ou statut additionnel.
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const StatCard = ({ icon: Icon, value, label, yellow, trend, className = '' }) => {
  return (
    <motion.div
      className={`stat-card ${yellow ? 'yellow' : ''} ${className}`}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className={`stat-card-icon ${yellow ? 'yellow' : ''}`}>
        {Icon && <Icon size={24} aria-hidden="true" />}
      </div>
      <div className="stat-card-info">
        <span className="stat-card-value">{value}</span>
        <span className="stat-card-label">{label}</span>
        {trend && <span className="stat-card-trend">{trend}</span>}
      </div>
    </motion.div>
  );
};

export default StatCard;
