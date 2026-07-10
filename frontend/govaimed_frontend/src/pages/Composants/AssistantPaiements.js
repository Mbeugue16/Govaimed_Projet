// src/pages/Composants/AssistantPaiements.js
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FiDollarSign, FiCheck } from 'react-icons/fi';
import { getData, putData } from '../../api/endpoint';
import DataTable from '../../components/ui/DataTable';
import DashboardPanel from '../../components/ui/DashboardPanel';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import Toast from '../../components/ui/Toast';
import PageTransition from '../../components/ui/PageTransition';

const AssistantPaiements = () => {
  const [rendezvous, setRendezvous] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPaiement, setFilterPaiement] = useState(''); // 'PAYE' ou 'IMPAYE'
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [actionLoading, setActionLoading] = useState(false);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ show: true, message, type });
  }, []);

  // Chargement des rendez-vous du jour pour l'espace guichet et mise à jour du tableau.
  const loadRendezvous = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getData('/rendezvous');
      setRendezvous(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      showToast('Impossible de charger les rendez-vous.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadRendezvous();
  }, [loadRendezvous]);

  // Helper pour vérifier si un rendez-vous est payé (ticketPaye || tag dans commentaire)
  const isRdvPaye = (rdv) => {
    return rdv.ticketPaye || (rdv.commentaire && rdv.commentaire.includes('[PAYE]'));
  };

  // Traitement du paiement (validation administrative)
  const handleValidatePayment = async (rdv) => {
    try {
      setActionLoading(true);
      
      // Concaténer la mention [PAYE] dans le commentaire pour le persister via l'API disponible
      const currentComment = rdv.commentaire || '';
      const updatedComment = currentComment.includes('[PAYE]') 
        ? currentComment 
        : `[PAYE] ${currentComment}`.trim();

      await putData(`/rendezvous/${rdv._id}`, {
        commentaire: updatedComment
      });

      showToast('Paiement validé avec succès !', 'success');
      loadRendezvous();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Erreur lors de la validation du paiement.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  // Filtrage
  const filteredRdv = useMemo(() => {
    return rendezvous.filter((r) => {
      const paye = isRdvPaye(r);
      if (filterPaiement === 'PAYE') return paye;
      if (filterPaiement === 'IMPAYE') return !paye;
      return true;
    });
  }, [rendezvous, filterPaiement]);

  const columns = [
    {
      key: 'dateRendezVous',
      label: 'Date & Heure',
      render: (r) => (
        <div>
          <span>{new Date(r.dateRendezVous).toLocaleDateString('fr-FR')}</span>
          <br />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {new Date(r.dateRendezVous).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      ),
    },
    {
      key: 'patientId.fullName',
      label: 'Patient',
      render: (r) => (
        <div>
          <strong>{r.patientId?.fullName || 'Patient Inconnu'}</strong>
          <br />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.patientId?.email || '—'}</span>
        </div>
      ),
    },
    {
      key: 'medecinId.fullName',
      label: 'Médecin assigné',
      render: (r) => <span>Dr. {r.medecinId?.fullName || 'Non assigné'}</span>,
    },
    {
      key: 'statut',
      label: 'Statut Médical',
      render: (r) => (
        <span className={`status-badge badge-default`}>
          {r.statut.replace('_', ' ')}
        </span>
      ),
    },
    {
      key: 'paiement',
      label: 'Statut Paiement',
      render: (r) => {
        const paye = isRdvPaye(r);
        return (
          <span className={`status-badge ${paye ? 'badge-active' : 'badge-inactive'}`}>
            {paye ? 'Ticket Payé' : 'Impayé'}
          </span>
        );
      },
    },
    {
      key: 'actions',
      label: 'Action administrative',
      sortable: false,
      render: (r) => {
        const paye = isRdvPaye(r);
        if (paye) {
          return (
            <span style={{ color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem' }}>
              <FiCheck /> Encaissé
            </span>
          );
        }
        return (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => handleValidatePayment(r)}
            disabled={actionLoading || r.statut === 'ANNULE'}
          >
            Encaisser Ticket
          </button>
        );
      },
    },
  ];

  return (
    <PageTransition className="assistant-paiements">
      <div style={{ marginBottom: '24px' }}>
        <h1 className="auth-title" style={{ fontSize: '1.8rem', margin: 0 }}>Gestion des Paiements</h1>
        <p className="auth-subtitle" style={{ margin: 0 }}>Suivi des encaissements des tickets modérateurs de consultation.</p>
      </div>

      <FilterBar style={{ marginBottom: '20px' }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Rechercher par patient, médecin..." />

        <select
          value={filterPaiement}
          onChange={(e) => setFilterPaiement(e.target.value)}
          className="admin-input"
          style={{ maxWidth: '220px' }}
        >
          <option value="">Tous les paiements</option>
          <option value="PAYE">Tickets Payés</option>
          <option value="IMPAYE">Tickets Impayés / En attente</option>
        </select>
      </FilterBar>

      <DashboardPanel title="Suivi financier des consultations" icon={FiDollarSign}>
        <DataTable
          columns={columns}
          data={filteredRdv}
          loading={loading}
          searchQuery={searchQuery}
          searchKeys={['patientId.fullName', 'patientId.email', 'medecinId.fullName']}
          pageSize={10}
          emptyTitle="Aucune transaction"
          emptyMessage="Aucun enregistrement ne correspond à vos critères."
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

export default AssistantPaiements;
export { AssistantPaiements };
