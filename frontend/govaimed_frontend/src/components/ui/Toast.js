// src/components/ui/Toast.js
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

/**
 * Composant Toast individuel.
 * @param {Object} props
 * @param {boolean} props.show - Affiche ou masque le toast.
 * @param {string} props.message - Contenu textuel.
 * @param {string} [props.type] - Type de message ('success', 'error', 'info').
 * @param {Function} props.onClose - Action de fermeture.
 * @param {number} [props.duration] - Durée en ms avant fermeture auto (défaut 4000).
 */
const Toast = ({ show, message, type = 'info', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [show, onClose, duration]);

  const icons = {
    success: <FiCheckCircle className="toast-type-icon text-success" />,
    error: <FiAlertCircle className="toast-type-icon text-error" />,
    info: <FiInfo className="toast-type-icon text-info" />,
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className={`toast-box ${type}`}
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          role="alert"
        >
          <div className="toast-content">
            {icons[type]}
            <p className="toast-message">{message}</p>
          </div>
          <button type="button" className="toast-close-btn" onClick={onClose} aria-label="Fermer la notification">
            <FiX size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
