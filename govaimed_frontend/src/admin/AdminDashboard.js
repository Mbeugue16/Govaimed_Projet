import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const [rendezVousJour, setRendezVousJour] = useState([]);

  const [stats, setStats] = useState({
    medecins: 0,
    patients: 0,
    dossiers: 0,
  });

  const [showProfile, setShowProfile] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [passwordData, setPasswordData] = useState({
    ancienMotDePasse: "",
    nouveauMotDePasse: "",
    confirmerMotDePasse: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("user"));

      const users = await api.getData("/users");

      const currentAdmin = users.find(
        (user) => user._id === currentUser.id
      );

      setAdmin(currentAdmin);

      const rdv = await api.getData("/rendezvous-hopital/aujourdhui");
      setRendezVousJour(rdv);

      const statistiques = await api.getData("/dashboard/stats");
      setStats(statistiques);

    } catch (error) {
      console.error("Erreur :", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordData.nouveauMotDePasse !== passwordData.confirmerMotDePasse) {
      alert("Les nouveaux mots de passe ne correspondent pas.");
      return;
    }

    alert("Formulaire prêt. Il reste à créer la route backend pour changer le mot de passe.");
  };

  if (loading) return <h2>Chargement...</h2>;

  if (!admin) return <h2>Administrateur introuvable.</h2>;

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <div className="dashboard-header">

        <h1>
          Bienvenue {admin.fullName} 
        </h1>

        <p>
          Vous êtes connecté en tant qu'Administrateur.
        </p>

        <div className="poste-sante">
          📍 Poste de santé :
          <strong>
            {" "}
            {admin.adminDetails?.permissions?.[0] || "Non renseigné"}
          </strong>
        </div>

      </div>

      {/* CARDS */}
      <div className="dashboard-cards">

        <div
          className="card"
          onClick={() => navigate("/medecins")}
        >
          <h2>👨‍⚕️</h2>
          <h3>{stats.medecins}</h3>
          <p>Médecins</p>
        </div>

        <div className="card">
          <h2>👥</h2>
          <h3>{stats.patients}</h3>
          <p>Patients</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/admin/rendezvous")}
        >
          <h3>📅 Rendez-vous</h3>
          <p>Consulter tous les rendez-vous confirmés</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/admin/dossiers")}
        >
          <h2>📂</h2>
          <h3>{stats.dossiers}</h3>
          <p>Dossiers médicaux</p>
        </div>

      </div>

      {/* RENDEZ-VOUS DU JOUR */}
      <div className="dashboard-section">

        <h2>📅 Rendez-vous du jour</h2>

        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Médecin</th>
              <th>Heure</th>
              <th>Statut</th>
            </tr>
          </thead>

          <tbody>
            {rendezVousJour.length === 0 ? (
              <tr>
                <td colSpan="4">
                  Aucun rendez-vous aujourd'hui.
                </td>
              </tr>
            ) : (
              rendezVousJour.map((rdv) => (
                <tr key={rdv._id}>
                  <td>{rdv.patientId?.fullName}</td>
                  <td>{rdv.medecinId?.fullName}</td>
                  <td>
                    {new Date(rdv.dateRendezVous).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td>{rdv.statut}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>

      {/* MON PROFIL */}
<div className="dashboard-section">

  <div className="quick-actions">

    <button onClick={() => setShowProfile(true)}>
      👤 Voir mon profil
    </button>

    {showProfile && (

      <div className="profile-inline">

        <div className={`profile-card ${showPasswordForm ? "profile-card-large" : ""}`}>

          <button
            className="close-btn"
            onClick={() => {
              setShowProfile(false);
              setShowPasswordForm(false);
            }}
          >
            ✖
          </button>

          <div className="profile-content">

            <div className="profile-info">

              <h2>👤 Mon profil</h2>

              <p><strong>Nom :</strong> {admin.fullName}</p>

              <p><strong>Email :</strong> {admin.email}</p>

              <p><strong>Rôle :</strong> {admin.role}</p>

              <p>
                <strong>Poste de santé :</strong>{" "}
                {admin.adminDetails?.permissions?.[0] || "Non renseigné"}
              </p>

              <hr />

              <button
                className="change-password-btn"
                onClick={() => setShowPasswordForm(true)}
              >
                🔑 Changer le mot de passe
              </button>

            </div>

            {showPasswordForm && (

              <div className="password-panel">

                <h2>🔑 Nouveau mot de passe</h2>

                <form onSubmit={handleChangePassword}>

                  <input
                    type="password"
                    name="ancienMotDePasse"
                    placeholder="Ancien mot de passe"
                    value={passwordData.ancienMotDePasse}
                    onChange={handlePasswordChange}
                    required
                  />

                  <input
                    type="password"
                    name="nouveauMotDePasse"
                    placeholder="Nouveau mot de passe"
                    value={passwordData.nouveauMotDePasse}
                    onChange={handlePasswordChange}
                    required
                  />

                  <input
                    type="password"
                    name="confirmerMotDePasse"
                    placeholder="Confirmer le mot de passe"
                    value={passwordData.confirmerMotDePasse}
                    onChange={handlePasswordChange}
                    required
                  />

                  <div className="password-actions">

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setShowPasswordForm(false)}
                    >
                      Annuler
                    </button>

                    <button
                      type="submit"
                      className="save-btn"
                    >
                      Enregistrer
                    </button>

                  </div>

                </form>

              </div>

            )}

          </div>

        </div>

      </div>

    )}

  </div>

</div>
    </div>
  );
};

export default AdminDashboard;