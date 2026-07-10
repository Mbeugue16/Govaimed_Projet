// src/pages/Composants/AssistantProfil.js
import React from 'react';
import { FiUser, FiMail, FiShield, FiTag } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { getDisplayName, getFirstName } from '../../utils/userDisplay';
import PageTransition from '../../components/ui/PageTransition';

const AssistantProfil = () => {
  const { user } = useAuth();
  const displayName = getDisplayName(user);
  const nameParts = displayName.split(/\s+/);
  const prenom = nameParts[0] || '—';
  const nom = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '—';

  return (
    <PageTransition className="patient-page">
      <div className="patient-page-header">
        <h1>Mon profil</h1>
        <p>Gérez vos informations personnelles et professionnelles</p>
      </div>

      <div className="profile-card-main">
        <div className="profile-photo-placeholder" aria-label="Photo de profil">
          {getFirstName(user).charAt(0).toUpperCase()}
        </div>
        <div className="profile-main-info">
          <h2>{displayName}</h2>
          <span className="profile-role-badge">{user?.role}</span>
        </div>
      </div>

      <div className="profile-fields">
        {[
          { icon: FiUser, label: 'Prénom', value: prenom },
          { icon: FiUser, label: 'Nom', value: nom },
          { icon: FiMail, label: 'Email professionnel', value: user?.email || '—' },
          { icon: FiShield, label: 'Statut du compte', value: user?.statut || 'ACTIF' },
          { icon: FiTag, label: 'Poste affecté', value: user?.assistantDetails?.poste || 'Guichetier / Accueil' },
        ].map((field) => (
          <div key={field.label} className="profile-field">
            <field.icon aria-hidden="true" />
            <div>
              <span className="field-label">{field.label}</span>
              <span className="field-value">{field.value}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="profile-note">
        Vos informations d'affectation sont administrées par la direction de l'établissement.
        Pour toute modification, veuillez contacter l'administrateur système.
      </p>
    </PageTransition>
  );
};

export default AssistantProfil;
export { AssistantProfil };
