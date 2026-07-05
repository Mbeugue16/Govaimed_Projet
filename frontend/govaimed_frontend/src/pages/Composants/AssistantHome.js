// src/pages/Composants/AssistantHome.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiCalendar, FiUsers, FiDollarSign, FiClock,
  FiAlertCircle, FiCheckCircle, FiTrendingUp, FiActivity, FiGrid,
  FiBell, FiShield
} from 'react-icons/fi';
import { FaUserMd } from 'react-icons/fa';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { getData } from '../../api/endpoint';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/ui/PageHeader';
import StatCard from '../../components/ui/StatCard';
import DashboardCard from '../../components/ui/DashboardCard';
import PageTransition from '../../components/ui/PageTransition';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const AssistantHome = () => {
  const { user } = useAuth();
  const [rendezvous, setRendezvous] = useState([]);
  const [medecins, setMedecins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [rdvData, medData] = await Promise.all([
        getData('/rendezvous'),
        getData('/users/medecins-rdv'),
      ]);
      setRendezvous(Array.isArray(rdvData) ? rdvData : []);
      setMedecins(Array.isArray(medData) ? medData : []);
    } catch (err) {
      console.error(err);
      setError('Impossible de charger les données du tableau de bord.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Filtrer les RDV du jour
  const rdvDuJour = rendezvous.filter((r) => {
    const today = new Date();
    const rdvDate = new Date(r.dateRendezVous);
    return (
      rdvDate.getDate() === today.getDate() &&
      rdvDate.getMonth() === today.getMonth() &&
      rdvDate.getFullYear() === today.getFullYear()
    );
  });

  // Statistiques
  const stats = {
    totalJour: rdvDuJour.length,
    presents: rdvDuJour.filter(r => r.statut === 'EN_COURS' || r.statut === 'TERMINE').length,
    enAttente: rdvDuJour.filter(r => r.statut === 'EN_ATTENTE').length,
    paye: rdvDuJour.filter(r => r.ticketPaye).length,
    nonPaye: rdvDuJour.filter(r => !r.ticketPaye).length,
    enCours: rdvDuJour.filter(r => r.statut === 'EN_COURS').length,
    termines: rdvDuJour.filter(r => r.statut === 'TERMINE').length,
  };

  // Liste des médecins occupés aujourd'hui (ceux ayant un rdv EN_COURS aujourd'hui)
  const medecinsOccupesIds = rdvDuJour
    .filter((r) => r.statut === 'EN_COURS' && r.medecinId?._id)
    .map((r) => r.medecinId._id);

  const medecinsEnConsultation = medecins.filter((m) => medecinsOccupesIds.includes(m._id)).length;
  const medecinsDisponibles = medecins.length - medecinsEnConsultation;

  // Données des Graphiques
  const chartDataStatut = [
    { name: 'En attente', value: rdvDuJour.filter(r => r.statut === 'EN_ATTENTE').length },
    { name: 'En cours', value: rdvDuJour.filter(r => r.statut === 'EN_COURS').length },
    { name: 'Terminé', value: rdvDuJour.filter(r => r.statut === 'TERMINE').length },
    { name: 'Annulé', value: rdvDuJour.filter(r => r.statut === 'ANNULE').length },
  ].filter(item => item.value > 0);

  // Répartition par service pour les rendez-vous du jour
  const serviceDistribution = rdvDuJour.reduce((acc, r) => {
    const serviceNom = r.serviceId?.nom || 'Non spécifié';
    acc[serviceNom] = (acc[serviceNom] || 0) + 1;
    return acc;
  }, {});

  const chartDataService = Object.keys(serviceDistribution).map((name) => ({
    name,
    value: serviceDistribution[name],
  }));

  // Alertes importantes
  const alertes = [];
  const rdvImpayes = rdvDuJour.filter(r => !r.ticketPaye && r.statut !== 'ANNULE');
  if (rdvImpayes.length > 0) {
    alertes.push({
      type: 'warning',
      text: `${rdvImpayes.length} patient(s) du jour n'ont pas encore payé leur ticket de consultation.`,
    });
  }
  const rdvEnAttenteEnRetard = rdvDuJour.filter(r => {
    const rdvTime = new Date(r.dateRendezVous).getTime();
    return r.statut === 'EN_ATTENTE' && rdvTime < Date.now() - 30 * 60000; // 30 minutes de retard
  });
  if (rdvEnAttenteEnRetard.length > 0) {
    alertes.push({
      type: 'danger',
      text: `${rdvEnAttenteEnRetard.length} rendez-vous en attente ont plus de 30 minutes de retard.`,
    });
  }

  // Activité récente (5 derniers rdv créés)
  const activiteRecente = [...rendezvous]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const formatTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <PageTransition className="assistant-home">
      <PageHeader
        user={user}
        subtitle="Espace Guichet unique et Gestion administrative de GovAiMed V2."
        actions={
          <Link to="rendezvous" className="btn btn-primary">
            <FiCalendar /> Planifier un Rendez-vous
          </Link>
        }
      />

      {error && (
        <div className="admin-error text-danger" style={{ marginBottom: '20px' }}>
          <FiAlertCircle /> {error}
        </div>
      )}

      {/* Résumé de la journée */}
      <div className="patient-quick-stats" style={{ marginBottom: '24px' }}>
        <StatCard icon={FiCalendar} value={stats.totalJour} label="Rendez-vous du jour" yellow />
        <StatCard icon={FiUsers} value={stats.presents} label="Patients présents" />
        <StatCard icon={FiClock} value={stats.enAttente} label="Demandes en attente" />
      </div>

      {/* Cartes statistiques détaillées */}
      <div className="dashboard-stats" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '24px' }}>
        <StatCard icon={FiCalendar} value={stats.totalJour} label="Rendez-vous du jour" yellow />
        <StatCard icon={FiUsers} value={stats.presents} label="Patients présents" />
        <StatCard icon={FiClock} value={stats.enAttente} label="Demandes en attente" />
        <StatCard icon={FiDollarSign} value={stats.paye} label="Tickets Payés" />
        <StatCard icon={FiAlertCircle} value={stats.nonPaye} label="Tickets Impayés" yellow />
        <StatCard icon={FiActivity} value={stats.enCours} label="Consultations en cours" />
        <StatCard icon={FiCheckCircle} value={stats.termines} label="Consultations terminées" />
        <StatCard icon={FaUserMd} value={medecinsDisponibles} label="Médecins disponibles" />
        <StatCard icon={FaUserMd} value={medecinsEnConsultation} label="Médecins en consultation" yellow />
      </div>

      {/* Alertes importantes */}
      {alertes.length > 0 && (
        <div className="assistant-alerts" style={{ marginBottom: '24px' }}>
          {alertes.map((alert, idx) => (
            <div key={idx} className={`alert-banner ${alert.type}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', borderRadius: '8px', marginBottom: '8px', fontSize: '0.9rem' }}>
              <FiAlertCircle size={20} />
              <span>{alert.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Accès rapide aux modules */}
      <nav className="patient-main-cards" aria-label="Accès rapide" style={{ marginBottom: '24px' }}>
        <DashboardCard to="rendezvous" icon={FiCalendar} emoji="📅" label="Rendez-vous" desc="Planifier et suivre les consultations" />
        <DashboardCard to="paiements" icon={FiDollarSign} emoji="💰" label="Paiements" desc="Encaisser et valider les tickets" />
        <DashboardCard to="medecins" icon={FaUserMd} emoji="👨‍⚕️" label="Médecins" desc="Disponibilités et affectations du jour" />
        <DashboardCard to="notifications" icon={FiBell} emoji="🔔" label="Alertes" desc="Notifications et rappels administratifs" />
      </nav>

      <div className="dashboard-panel" style={{ marginBottom: '24px' }}>
        <div className="dashboard-panel-header">
          <h2 className="dashboard-panel-title"><FiShield aria-hidden="true" /> Informations utiles</h2>
        </div>
        <p className="panel-empty">Les données présentées ci-dessous sont issues des endpoints backend disponibles et mises à jour en temps réel.</p>
      </div>

      {/* Graphiques de performance */}
      <div className="patient-panels" style={{ marginBottom: '24px' }}>
        <section className="patient-panel">
          <h2><FiTrendingUp aria-hidden="true" /> Statuts des RDV du jour</h2>
          <div style={{ width: '100%', height: 250 }}>
            {chartDataStatut.length > 0 ? (
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={chartDataStatut}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartDataStatut.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="panel-empty" style={{ paddingTop: '80px' }}>Aucune donnée à afficher pour aujourd'hui</p>
            )}
          </div>
        </section>

        <section className="patient-panel">
          <h2><FiGrid aria-hidden="true" /> Répartition par service médical</h2>
          <div style={{ width: '100%', height: 250 }}>
            {chartDataService.length > 0 ? (
              <ResponsiveContainer>
                <BarChart data={chartDataService}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
                  <Bar dataKey="value" fill="#0088FE" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="panel-empty" style={{ paddingTop: '80px' }}>Aucune donnée à afficher pour aujourd'hui</p>
            )}
          </div>
        </section>
      </div>

      {/* Activité récente et Calendrier sommaire */}
      <div className="patient-panels">
        <section className="patient-panel patient-panel-wide">
          <h2><FiActivity aria-hidden="true" /> Derniers rendez-vous enregistrés</h2>
          {loading ? (
            <p className="panel-empty">Chargement de l'activité...</p>
          ) : activiteRecente.length === 0 ? (
            <p className="panel-empty">Aucun rendez-vous planifié.</p>
          ) : (
            <ul className="panel-list">
              {activiteRecente.map((rdv) => (
                <li key={rdv._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <FiCalendar size={18} style={{ color: 'var(--primary-color)' }} />
                    <div>
                      <strong>{rdv.patientId?.fullName || 'Patient Inconnu'}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Médecin : Dr. {rdv.medecinId?.fullName || 'Non assigné'} | Service : {rdv.serviceId?.nom || '—'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{formatTime(rdv.dateRendezVous)}</span>
                    <span className={`status-badge ${rdv.ticketPaye ? 'badge-active' : 'badge-inactive'}`}>
                      {rdv.ticketPaye ? 'Payé' : 'Non payé'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </PageTransition>
  );
};

export default AssistantHome;
export { AssistantHome };
