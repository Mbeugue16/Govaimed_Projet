import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiFolder, FiCalendar, FiUsers, FiFileText,
  FiBell, FiClock, FiActivity, FiShield,
  FiArrowRight,
} from "react-icons/fi";
import { FaUserMd } from "react-icons/fa";
import { getData } from "../../api/endpoint";
import { useAuth } from "../../context/AuthContext";
import { SkeletonList } from "../../components/ui/Skeleton";
import PageTransition from "../../components/ui/PageTransition";
import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import DashboardCard from "../../components/ui/DashboardCard";
import DashboardPanel from "../../components/ui/DashboardPanel";
import EmptyState from "../../components/ui/EmptyState";

const mainCards = [
  { to: "mes-dossiers", icon: FiFolder, emoji: "🗂️", label: "Mon dossier", desc: "Accéder à vos informations de santé" },
  { to: "nouveau-rdv", icon: FiCalendar, emoji: "🗓️", label: "Prendre rendez-vous", desc: "Planifier rapidement une consultation" },
  { to: "mes-medecins", icon: FiUsers, emoji: "👨‍⚕️", label: "Mon médecin", desc: "Voir votre équipe de soins" },
  { to: "prescriptions", icon: FiFileText, emoji: "💊", label: "Mes ordonnances", desc: "Consulter vos traitements" },
];

const DashboardHome = () => {
  const { user } = useAuth();
  const [dossiers, setDossiers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getData("/patient/dossiers");
        setDossiers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const medecinsUniques = [
    ...new Map(
      dossiers
        .filter((d) => d.medecin?._id || d.medecin?.fullName)
        .map((d) => [d.medecin?._id || d.medecin?.fullName, d.medecin])
    ).values(),
  ];

  const dernierDossier = dossiers[0];
  const dernierMedecin = dernierDossier?.medecin?.fullName;

  return (
    <PageTransition className="patient-home">
      <PageHeader
        user={user}
        subtitle="Tout ce dont vous avez besoin en un seul endroit, avec des actions simples et rapides."
        actions={
          <Link to="nouveau-rdv" className="btn btn-primary">
            <FiCalendar /> Prendre un rendez-vous
          </Link>
        }
      />

      <div className="patient-quick-stats">
        {loading ? (
          <SkeletonList count={3} />
        ) : (
          <>
            <StatCard icon={FiFolder} value={dossiers.length} label="Dossier(s) disponible(s)" />
            <StatCard icon={FiUsers} value={medecinsUniques.length} label="Médecin(s) référencé(s)" />
            <StatCard icon={FiShield} value={dernierMedecin ? '✓' : '—'} label="Dernière consultation" />
          </>
        )}
      </div>

      <nav className="patient-main-cards" aria-label="Accès rapide">
        {mainCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <DashboardCard to={card.to} icon={card.icon} emoji={card.emoji} label={card.label} desc={card.desc} />
          </motion.div>
        ))}
      </nav>

      <div className="patient-quick-actions">
        <Link to="mes-dossiers" className="patient-action-card primary">
          <div>
            <strong>Voir mon dossier</strong>
            <span>Informations médicales et suivi</span>
          </div>
          <FiArrowRight />
        </Link>
        <Link to="nouveau-rdv" className="patient-action-card secondary">
          <div>
            <strong>Prendre rendez-vous</strong>
            <span>En quelques secondes</span>
          </div>
          <FiArrowRight />
        </Link>
      </div>

      <div className="patient-panels">
        <DashboardPanel title="À retenir" icon={FiActivity}>
          {loading ? (
            <SkeletonList count={2} />
          ) : dossiers.length === 0 ? (
            <EmptyState title="Aucune information à afficher" message="Prenez rendez-vous pour commencer à suivre votre parcours de soins." />
          ) : (
            <ul className="panel-list">
              {dossiers.slice(0, 3).map((d) => (
                <li key={d._id}>
                  <FiFolder aria-hidden="true" />
                  <div>
                    <strong>Dossier médical</strong>
                    <span>Dr. {d.medecin?.fullName || '—'}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </DashboardPanel>

        <DashboardPanel title="Vos prochaines étapes" icon={FiBell}>
          <p className="panel-empty">
            Aucun rappel à afficher pour le moment.
            <Link to="notifications" className="panel-link"> Voir les notifications</Link>
          </p>
        </DashboardPanel>

        <DashboardPanel title="Prochain rendez-vous" icon={FiClock} className="patient-panel-wide">
          <p className="panel-empty">
            Aucun rendez-vous planifié.
            <Link to="nouveau-rdv" className="panel-link"> Réserver maintenant</Link>
          </p>
        </DashboardPanel>

        {dernierMedecin && (
          <DashboardPanel title="Dernier médecin consulté" icon={FaUserMd}>
            <div className="doctor-chip">
              <div className="doctor-avatar">{dernierMedecin.charAt(0)}</div>
              <div>
                <strong>Dr. {dernierMedecin}</strong>
                <span>{dernierDossier?.medecin?.email || ''}</span>
              </div>
            </div>
          </DashboardPanel>
        )}
      </div>
    </PageTransition>
  );
};

export default DashboardHome;
