import React from "react";
import { useNavigate } from "react-router-dom";
import "./SuperAdminDashboard.css";


const SuperAdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="superadmin-dashboard">

      <h1>Dashboard Super Admin</h1>

      <div className="superadmin-cards">

        <div
          className="superadmin-card"
          onClick={() => navigate("/superadmin/users")}
        >
          <h3>👥 Utilisateurs</h3>
          <p>Gérer tous les utilisateurs</p>
        </div>

        <div
          className="superadmin-card"
          onClick={() => navigate("/superadmin/admins")}
        >
          <h3>🛡️ Administrateurs</h3>
          <p>Créer et gérer les administrateurs</p>
        </div>

        <div
  className="superadmin-card"
  onClick={() => navigate("/superadmin/dossiers")}
>
  <h3>📂 Dossiers médicaux</h3>
  <p>Accéder à tous les dossiers de tous les hôpitaux</p>
</div>

       <div
  className="superadmin-card"
  onClick={() => navigate("/superadmin/specialites")}
>
  <h3>🩺 Spécialités médicales</h3>
  <p>Voir la répartition des médecins par spécialité</p>
</div>

        <div
          className="superadmin-card"
          onClick={() => navigate("/superadmin/hopitaux")}
        >
          <h3>🏥 Hôpitaux</h3>
          <p>Gérer les hôpitaux du système</p>
        </div>
       <div
  className="superadmin-card"
  onClick={() => navigate("/superadmin/statistiques")}
>
  <h3>Statistiques</h3>
  <p>Voir les statistiques globales</p>
</div>

      </div>

    </div>
  );
};

export default SuperAdminDashboard;