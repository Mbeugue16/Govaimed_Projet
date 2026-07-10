// src/pages/Composants/AssistantRendezVous.js
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { FiCalendar, FiPlus, FiTrash2, FiClock } from 'react-icons/fi';
import { getData, postData, putData, deleteData } from '../../api/endpoint';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import DashboardPanel from '../../components/ui/DashboardPanel';
import SearchBar from '../../components/ui/SearchBar';
import FilterBar from '../../components/ui/FilterBar';
import ConfirmModal from '../../components/ui/ConfirmModal';
import Toast from '../../components/ui/Toast';
import PageTransition from '../../components/ui/PageTransition';

const AssistantRendezVous = () => {
  const [rendezvous, setRendezvous] = useState([]);
  const [medecins, setMedecins] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [filterMedecin, setFilterMedecin] = useState('');

  // Toast & Modale
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, rdvId: null });

  // Formulaire de création / édition
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [form, setForm] = useState({
    patientId: '',
    medecinId: '',
    serviceId: '',
    dateRendezVous: '',
    commentaire: '',
  });

  const showToast = useCallback((message, type = 'info') => {
    setToast({ show: true, message, type });
  }, []);

  // Chargement initial des rendez-vous, médecins et services disponibles pour l'assistant.
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [rdvData, medData, servData] = await Promise.all([
        getData('/rendezvous'),
        getData('/users/medecins-rdv'),
        getData('/services-rdv'),
      ]);
      setRendezvous(Array.isArray(rdvData) ? rdvData : []);
      setMedecins(Array.isArray(medData) ? medData : []);
      setServices(Array.isArray(servData) ? servData : []);
    } catch (err) {
      console.error(err);
      showToast('Erreur lors du chargement des données.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Reconstituer la liste des patients connus à partir de tous les rendez-vous existants
  const patientsConnus = useMemo(() => {
    const map = new Map();
    rendezvous.forEach((r) => {
      if (r.patientId && r.patientId._id) {
        map.set(r.patientId._id, r.patientId);
      }
    });
    return Array.from(map.values());
  }, [rendezvous]);

  // Filtrage combiné (statut, médecin et recherche textuelle)
  const filteredRdv = useMemo(() => {
    return rendezvous.filter((r) => {
      const matchStatut = filterStatut ? r.statut === filterStatut : true;
      const matchMedecin = filterMedecin ? r.medecinId?._id === filterMedecin : true;
      return matchStatut && matchMedecin;
    });
  }, [rendezvous, filterStatut, filterMedecin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.patientId || !form.medecinId || !form.dateRendezVous) {
      showToast('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    try {
      setFormLoading(true);
      const payload = {
        patientId: form.patientId,
        medecinId: form.medecinId,
        serviceId: form.serviceId || null,
        dateRendezVous: form.dateRendezVous,
        commentaire: form.commentaire,
      };

      await postData('/rendezvous', payload);
      showToast('Rendez-vous planifié avec succès !', 'success');
      setShowForm(false);
      setForm({ patientId: '', medecinId: '', serviceId: '', dateRendezVous: '', commentaire: '' });
      loadData();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Erreur lors de la planification.', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateStatut = async (rdvId, currentStatut, nextStatut) => {
    const transitions = {
      EN_ATTENTE: ['PROPOSE', 'EN_COURS', 'ANNULE'],
      PROPOSE: ['EN_ATTENTE', 'ANNULE'],
      EN_COURS: ['TERMINE'],
      TERMINE: [],
      ANNULE: [],
    };

    if (!transitions[currentStatut]?.includes(nextStatut)) {
      showToast(`Transition de statut invalide : ${currentStatut} → ${nextStatut}`, 'error');
      return;
    }

    try {
      await putData(`/rendezvous/${rdvId}`, { statut: nextStatut });
      showToast('Statut du rendez-vous mis à jour !', 'success');
      loadData();
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Erreur lors de la mise à jour.', 'error');
    }
  };

  const handleDeleteClick = (rdvId) => {
    setDeleteModal({ isOpen: true, rdvId });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteData(`/rendezvous/${deleteModal.rdvId}`);
      showToast('Rendez-vous annulé et supprimé !', 'success');
      setRendezvous(rendezvous.filter(r => r._id !== deleteModal.rdvId));
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la suppression.', 'error');
    } finally {
      setDeleteModal({ isOpen: false, rdvId: null });
    }
  };

  const columns = [
    {
      key: 'rang',
      label: 'Rang / Heure',
      render: (r) => (
        <div>
          <span style={{ fontWeight: 600 }}>#{r.rang}</span>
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
      label: 'Médecin & Service',
      render: (r) => (
        <div>
          <span>Dr. {r.medecinId?.fullName || 'Non assigné'}</span>
          <br />
          <span className="role-badge" style={{ fontSize: '0.75rem', marginTop: '2px', display: 'inline-block' }}>
            {r.serviceId?.nom || 'Sans service'}
          </span>
        </div>
      ),
    },
    {
      key: 'ticketPaye',
      label: 'Ticket',
      render: (r) => (
        <span className={`status-badge ${r.ticketPaye ? 'badge-active' : 'badge-inactive'}`}>
          {r.ticketPaye ? 'Payé' : 'Impayé'}
        </span>
      ),
    },
    {
      key: 'statut',
      label: 'Statut',
      render: (r) => <StatusBadge status={r.statut} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (r) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          {r.statut === 'EN_ATTENTE' && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => handleUpdateStatut(r._id, r.statut, 'EN_COURS')}
              title="Lancer la consultation"
            >
              Appeler
            </button>
          )}
          {r.statut === 'EN_COURS' && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => handleUpdateStatut(r._id, r.statut, 'TERMINE')}
              title="Terminer la consultation"
            >
              Terminer
            </button>
          )}
          {['EN_ATTENTE', 'PROPOSE'].includes(r.statut) && (
            <button
              type="button"
              className="btn btn-sm btn-danger-outline"
              onClick={() => handleUpdateStatut(r._id, r.statut, 'ANNULE')}
              title="Annuler le rendez-vous"
            >
              Annuler
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => handleDeleteClick(r._id)}
            title="Supprimer définitivement"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <PageTransition className="assistant-rendezvous">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 className="auth-title" style={{ fontSize: '1.8rem', margin: 0 }}>Gestion des Rendez-vous</h1>
          <p className="auth-subtitle" style={{ margin: 0 }}>Planifiez et suivez l'état d'occupation des box de consultation.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <FiPlus /> {showForm ? 'Masquer le formulaire' : 'Nouveau rendez-vous'}
        </button>
      </div>

      {showForm && (
        <DashboardPanel title="Planifier un rendez-vous médical" icon={FiCalendar}>
          <form onSubmit={handleSubmit} className="contact-form" style={{ maxWidth: '100%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div className="form-group">
                <label htmlFor="patientId">Patient *</label>
                <select
                  id="patientId"
                  value={form.patientId}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  name="patientId"
                  className="form-input"
                  required
                >
                  <option value="">-- Sélectionner un patient --</option>
                  {patientsConnus.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.fullName} ({p.email})
                    </option>
                  ))}
                </select>
                <small style={{ color: 'var(--text-muted)' }}>
                  Note: Vous pouvez sélectionner parmi les patients connus enregistrés dans les RDV existants.
                </small>
              </div>

              <div className="form-group">
                <label htmlFor="medecinId">Médecin *</label>
                <select
                  id="medecinId"
                  value={form.medecinId}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  name="medecinId"
                  className="form-input"
                  required
                >
                  <option value="">-- Sélectionner un médecin --</option>
                  {medecins.map((m) => (
                    <option key={m._id} value={m._id}>
                      Dr. {m.fullName} ({m.medecinDetails?.specialite || 'Généraliste'})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="serviceId">Service (Optionnel)</label>
                <select
                  id="serviceId"
                  value={form.serviceId}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  name="serviceId"
                  className="form-input"
                >
                  <option value="">-- Sélectionner un service --</option>
                  {services.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="dateRendezVous">Date & Heure *</label>
                <input
                  type="datetime-local"
                  id="dateRendezVous"
                  name="dateRendezVous"
                  value={form.dateRendezVous}
                  onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label htmlFor="commentaire">Commentaire administratif / Notes</label>
              <textarea
                id="commentaire"
                name="commentaire"
                value={form.commentaire}
                onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
                className="form-textarea"
                rows="3"
                placeholder="Raison de consultation, notes administratives..."
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn btn-primary" disabled={formLoading}>
                {formLoading ? 'Planification...' : 'Enregistrer'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                Annuler
              </button>
            </div>
          </form>
        </DashboardPanel>
      )}

      {/* Barre de Recherche et Filtres */}
      <FilterBar style={{ marginBottom: '20px' }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder="Rechercher par patient, médecin..." />

        <select
          value={filterStatut}
          onChange={(e) => setFilterStatut(e.target.value)}
          className="admin-input"
          style={{ maxWidth: '200px' }}
        >
          <option value="">Tous les statuts</option>
          <option value="EN_ATTENTE">En attente</option>
          <option value="PROPOSE">Proposé</option>
          <option value="EN_COURS">En cours</option>
          <option value="TERMINE">Terminé</option>
          <option value="ANNULE">Annulé</option>
        </select>

        <select
          value={filterMedecin}
          onChange={(e) => setFilterMedecin(e.target.value)}
          className="admin-input"
          style={{ maxWidth: '200px' }}
        >
          <option value="">Tous les médecins</option>
          {medecins.map((m) => (
            <option key={m._id} value={m._id}>
              Dr. {m.fullName}
            </option>
          ))}
        </select>
      </FilterBar>

      <DashboardPanel title="Liste globale des consultations programmées" icon={FiClock}>
        <DataTable
          columns={columns}
          data={filteredRdv}
          loading={loading}
          searchQuery={searchQuery}
          searchKeys={['patientId.fullName', 'patientId.email', 'medecinId.fullName', 'serviceId.nom']}
          pageSize={10}
          emptyTitle="Aucun rendez-vous"
          emptyMessage="Aucun rendez-vous ne correspond à vos critères."
        />
      </DashboardPanel>

      {/* Modale d'annulation de RDV */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, rdvId: null })}
        onConfirm={handleDeleteConfirm}
        title="Supprimer définitivement le rendez-vous"
        message="Êtes-vous sûr de vouloir supprimer définitivement ce rendez-vous ? Cette action retirera le patient de la file d'attente."
        confirmText="Supprimer"
        isDanger
      />

      {/* Notification Toast */}
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </PageTransition>
  );
};

export default AssistantRendezVous;
export { AssistantRendezVous };
