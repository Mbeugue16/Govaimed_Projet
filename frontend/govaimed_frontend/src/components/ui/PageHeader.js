// src/components/ui/PageHeader.js
import React, { useState, useEffect } from 'react';
import Avatar from './Avatar';
import { getGreeting, formatDateFr } from '../../utils/userDisplay';

/**
 * En-tête de page standardisé pour tous les espaces de travail.
 * Affiche les salutations, la date du jour, l'heure en direct, et des actions.
 * @param {Object} props
 * @param {Object} props.user - Profil de l'utilisateur connecté.
 * @param {string} [props.title] - Titre alternatif de la page (si défini, masque le message de bienvenue).
 * @param {string} [props.subtitle] - Sous-titre descriptif.
 * @param {React.ReactNode} [props.actions] - Zone de boutons d'action à droite.
 * @param {boolean} [props.showDateTime] - Affiche la date et l'heure en temps réel.
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const PageHeader = ({ user, title, subtitle, actions, showDateTime = true, className = '' }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    if (!showDateTime) return;
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [showDateTime]);

  const formattedTime = time.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const headingText = title || getGreeting(user);

  return (
    <header className={`page-header ${className}`}>
      <div className="page-header-main">
        <div className="page-header-content">
          <h1>{headingText}</h1>
          {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
          {showDateTime && (
            <p className="page-header-datetime" aria-live="polite">
              <span className="date-pill">{formatDateFr(time)}</span>
              <span className="time-pill">{formattedTime}</span>
            </p>
          )}
        </div>
        {user && !title && (
          <div className="page-header-profile">
            <Avatar name={user.fullName || user.email} role={user.role} size="lg" />
          </div>
        )}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  );
};

export default PageHeader;
