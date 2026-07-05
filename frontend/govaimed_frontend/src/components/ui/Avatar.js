// src/components/ui/Avatar.js
import React from 'react';

/**
 * Composant Avatar pour les profils utilisateurs.
 * @param {Object} props
 * @param {string} [props.name] - Nom d'utilisateur pour en extraire l'initiale.
 * @param {string} [props.src] - Source de l'image de profil optionnelle.
 * @param {string} [props.role] - Rôle utilisateur pour ajuster la couleur de contour.
 * @param {string} [props.size] - Taille de l'avatar (sm, md, lg).
 * @param {string} [props.className] - Classe CSS additionnelle.
 */
const Avatar = ({ name = 'U', src, role, size = 'md', className = '' }) => {
  const initial = name.trim().charAt(0).toUpperCase();

  const roleColorClasses = {
    Patient: 'avatar-patient',
    Medecin: 'avatar-medecin',
    Assistant: 'avatar-assistant',
    Admin: 'avatar-admin',
    SuperAdmin: 'avatar-superadmin',
  };

  const roleClass = roleColorClasses[role] || 'avatar-default';
  const sizeClass = `avatar-${size}`;

  return (
    <div className={`avatar-wrapper ${sizeClass} ${roleClass} ${className}`} aria-label={`Avatar de ${name}`}>
      {src ? (
        <img src={src} alt={name} className="avatar-img" loading="lazy" />
      ) : (
        <span className="avatar-initial" aria-hidden="true">
          {initial}
        </span>
      )}
    </div>
  );
};

export default Avatar;
