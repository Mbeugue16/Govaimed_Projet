// src/pages/Composants/AssistantMedecins.js
import React, { useState, useEffect, useMemo } from 'react';
import { FaUserMd } from 'react-icons/fa';
import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';
import { getData } from '../../api/endpoint';
import DataTable from '../../components/ui/DataTable';
import DashboardPanel from '../../components/ui/DashboardPanel';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import Avatar from '../../components/ui/Avatar';
import Toast from '../../components/ui/Toast';
import PageTransition from '../../components/ui/PageTransition';

const AssistantMedecins = () => {
  const [medecins, setMedecins] = useState([]);
  const [rendezvous, setRendezvous] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpecialite, setFilterSpecialite] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  const loadData = async () => {
    try {
      setLoading(true);
      const [medData, rdvData] = await Promise.all([
        getData('/users/medecins-rdv'),
        getData('/rendezvous'),
      ]);
      setMedecins(Array.isArray(medData) ? medData : []);
      setRendezvous(Array.isArray(rdvData) ? rdvData : []);
    } catch (err) {
      console.error(err);
      showToast('Impossible de charger les praticiens.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
  };

  // Liste des spécialités pour le filtre
  const specialites = useMemo(() => {
    const specs = medecins
      .map((m) => m.medecinDetails?.specialite)
      .filter(Boolean);
    return [...new Set(specs)];
  }, [medecins]);

  // Déterminer le statut actuel en temps réel des box
  const getMedecinStatus = (medId) => {
    const today = new Date();
    // Chercher s'il y a un rendez-vous EN_COURS aujourd'hui pour ce médecin
    const currentRdv = rendezvous.find((r) => {
      const rdvDate = new Date(r.dateRendezVous);
      const isToday =
        rdvDate.getDate() === today.getDate() &&
        rdvDate.getMonth() === today.getMonth() &&
        rdvDate.getFullYear() === today.getFullYear();

      return r.medecinId?._id === medId && r.statut === 'EN_COURS' && isToday;
    });

    if (currentRdv) {
      return {
        label: 'En consultation',
        class: 'badge-ongoing',
        patient: currentRdv.patientId?.fullName || 'Patient'
      };
    }
    return {
      label: 'Disponible',
      class: 'badge-active',
      patient: null
    };
  };

  // Filtrage
  const filteredMedecins = useMemo(() => {
    return medecins.filter((m) => {
      const spec = m.medecinDetails?.specialite || '';
      const matchSpec = filterSpecialite ? spec.toUpperCase() === filterSpecialite.toUpperCase() : true;
      return matchSpec;
    });
  }, [medecins, filterSpecialite]);

  const columns = [
    {
      key: 'avatar',
      label: 'Médecin',
      sortable: false,
      render: (m) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Avatar name={m.fullName} role="Medecin" size="md" />
          <div>
            <strong>Dr. {m.fullName}</strong>
            <br />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {m.medecinDetails?.specialite || 'Médecine Générale'}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'contact',
      label: 'Informations de Contact',
      sortable: false,
      render: (m) => (
        <div style={{ fontSize: '0.85rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <FiMail size={12} /> {m.email}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FiPhone size={12} /> {m.medecinDetails?.telephone || '—'}
          </span>
        </div>
      ),
    },
    {
      key: 'cabinet',
      label: 'Cabinet / Bureau',
      render: (m) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
          <FiMapPin size={14} style={{ color: 'var(--primary-color)' }} />
          <span>{m.medecinDetails?.adresseCabinet || 'Bureau Consultation'}</span>
        </div>
      ),
    },
    {
      key: 'statut',
      label: 'Statut du Box',
      sortable: false,
      render: (m) => {
        const status = getMedecinStatus(m._id);
        return (
          <div>
            <span className={`status-badge ${status.class}`}>
              {status.label}
            </span>
            {status.patient && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Avec: {status.patient}
              </div>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <PageTransition className="assistant-medecins">
      <div style={{ marginBottom: '24px' }}>
        <h1 className="auth-title" style={{ fontSize: '1.8rem', margin: 0 }}>Gestion des Médecins</h1>
        <p className="auth-subtitle" style={{ margin: 0 }}>Suivi des présences, cabinets d'affectation et statuts d'occupation en direct.</p>
      </div>

      <FilterBar style={{ marginBottom: '20px' }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Rechercher un médecin par son nom..." />

        <select
          value={filterSpecialite}
          onChange={(e) => setFilterSpecialite(e.target.value)}
          className="admin-input"
          style={{ maxWidth: '250px' }}
        >
          <option value="">Toutes les spécialités</option>
          {specialites.map((spec) => (
            <option key={spec} value={spec}>
              {spec}
            </option>
          ))}
        </select>
      </FilterBar>

      <DashboardPanel title="Annuaire et occupation des praticiens" icon={FaUserMd}>
        <DataTable
          columns={columns}
          data={filteredMedecins}
          loading={loading}
          searchQuery={searchQuery}
          searchKeys={['fullName', 'email', 'medecinDetails.specialite']}
          pageSize={10}
          emptyTitle="Aucun médecin trouvé"
          emptyMessage="Aucun médecin ne correspond à votre recherche."
        />
      </DashboardPanel>

      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </PageTransition>
  );
};

export default AssistantMedecins;
export { AssistantMedecins };
