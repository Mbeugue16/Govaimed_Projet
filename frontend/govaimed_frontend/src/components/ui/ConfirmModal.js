// src/components/ui/ConfirmModal.js
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';

/**
 * Modale de confirmation élégante et accessible.
 * @param {Object} props
 * @param {boolean} props.isOpen - Gère la visibilité de la modale.
 * @param {Function} props.onClose - Action d'annulation.
 * @param {Function} props.onConfirm - Action de confirmation.
 * @param {string} [props.title] - Titre de la modale.
 * @param {string} [props.message] - Message d'explication.
 * @param {string} [props.confirmText] - Texte du bouton de validation.
 * @param {string} [props.cancelText] - Texte du bouton d'annulation.
 * @param {boolean} [props.isDanger] - Applique des styles de danger (rouge) sur le bouton de confirmation.
 */
const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirmer l\'action',
  message = 'Êtes-vous sûr de vouloir effectuer cette action ? Cette opération peut être irréversible.',
  confirmText = 'Confirmer',
  cancelText = 'Annuler',
  isDanger = false,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay-wrap" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          {/* Fond obscurci */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Corps de la modale */}
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.3 }}
          >
            <div className="modal-header-section">
              <div className={`modal-alert-icon-circle ${isDanger ? 'danger' : 'info'}`}>
                <FiAlertTriangle aria-hidden="true" />
              </div>
              <h3 id="modal-title">{title}</h3>
            </div>
            <div className="modal-body-section">
              <p>{message}</p>
            </div>
            <div className="modal-actions-section">
              <button type="button" className="btn-modal-cancel" onClick={onClose}>
                {cancelText}
              </button>
              <button
                type="button"
                className={`btn-modal-confirm ${isDanger ? 'danger' : 'primary'}`}
                onClick={onConfirm}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
