// src/components/ui/DashboardCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Composant de carte cliquable ou conteneur de navigation.
 * @param {Object} props
 * @param {string} [props.to] - Chemin de redirection (si défini, utilise un Link).
 * @param {React.ComponentType} props.icon - Icône principale.
 * @param {string} [props.emoji] - Émoticône optionnelle pour donner un style unique.
 * @param {string} props.label - Titre de la carte.
 * @param {string} [props.desc] - Description de la carte.
 * @param {string} [props.className] - Classe CSS additionnelle.
 * @param {React.ReactNode} [props.children] - Contenu enfant optionnel.
 * @param {Function} [props.onClick] - Gestionnaire de clic si 'to' n'est pas défini.
 */
const DashboardCard = ({ to, icon: Icon, emoji, label, desc, className = '', children, onClick }) => {
  const content = (
    <>
      {emoji && <span className="dash-card-emoji" aria-hidden="true">{emoji}</span>}
      <div className="dash-card-content">
        <strong>{label}</strong>
        {desc && <span>{desc}</span>}
        {children}
      </div>
      {Icon && <Icon className="dash-card-icon" aria-hidden="true" />}
    </>
  );

  const cardClasses = `dash-card ${className}`;

  if (to) {
    return (
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <Link to={to} className={cardClasses}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      onClick={onClick}
      className={`${cardClasses} clickable`}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {content}
    </motion.div>
  );
};

export default DashboardCard;
