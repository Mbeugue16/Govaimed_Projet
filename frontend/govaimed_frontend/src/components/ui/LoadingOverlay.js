// src/components/ui/LoadingOverlay.js
import React from 'react';

/**
 * Composant de superposition de chargement pour bloquer les actions utilisateur pendant une requête.
 * @param {Object} props
 * @param {boolean} props.active - Active le voile.
 * @param {string} [props.message] - Texte indicatif.
 * @param {boolean} [props.fullScreen] - Voile sur l'écran complet ou confiné au parent.
 */
const LoadingOverlay = ({ active, message = 'Chargement en cours...', fullScreen = false }) => {
  if (!active) return null;

  return (
    <div className={`loading-overlay-wrap ${fullScreen ? 'fullscreen' : 'container-bound'}`} role="status" aria-live="polite">
      <div className="loading-overlay-content">
        <div className="loading-spinner" aria-hidden="true" />
        {message && <p className="loading-overlay-message">{message}</p>}
      </div>
    </div>
  );
};

export default LoadingOverlay;
