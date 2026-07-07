import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./AdminManagement.css";

const AdminManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      const data = await api.getData("/users");

      const adminsOnly = data.filter(
  (user) => user.role === "Admin"
);

      setAdmins(adminsOnly);
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  const filteredAdmins = admins.filter((admin) => {
    const posteSante = admin.adminDetails?.permissions?.[0] || "";

    return (
      admin.fullName.toLowerCase().includes(search.toLowerCase()) ||
      admin.email.toLowerCase().includes(search.toLowerCase()) ||
      posteSante.toLowerCase().includes(search.toLowerCase())
    );
  });

  const voirAdmin = (admin) => {
    alert(`
Nom : ${admin.fullName}

Email : ${admin.email}

Poste de santé : ${admin.adminDetails?.permissions?.[0] || "Non renseigné"}

Code administrateur : ${admin.adminDetails?.adminCode || "Non renseigné"}

Statut : ${admin.statut}

Date de création : ${
      admin.createdAt
        ? new Date(admin.createdAt).toLocaleString("fr-FR")
        : "Non renseignée"
    }
`);
  };
const toggleAdminStatut = async (admin) => {
  const nouveauStatut = admin.statut === "ACTIF" ? "INACTIF" : "ACTIF";

  const confirmation = window.confirm(
    `Voulez-vous vraiment ${
      nouveauStatut === "INACTIF" ? "désactiver" : "activer"
    } cet administrateur ?`
  );

  if (!confirmation) return;

  try {
    await api.putData(`/users/${admin._id}`, {
      statut: nouveauStatut,
    });

    loadAdmins();

    alert(
      `Administrateur ${
        nouveauStatut === "INACTIF" ? "désactivé" : "activé"
      } avec succès.`
    );
  } catch (error) {
    console.error(error);
    alert("Erreur lors de la modification du statut.");
  }
};
  return (
    <div className="admin-management">
      <h1>Gestion des administrateurs</h1>

      <p>
        Consultez tous les administrateurs enregistrés sur la plateforme.
      </p>

      <input
        type="text"
        placeholder="Rechercher un administrateur..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="admin-search-input"
      />

      <table className="admin-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Poste de santé</th>
            <th>Email</th>
            <th>Statut</th>
            <th>Dernière connexion</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredAdmins.map((admin) => (
            <tr key={admin._id}>
              <td>{admin.fullName}</td>

              <td>
                {admin.adminDetails?.permissions?.[0] || "-"}
              </td>

              <td>{admin.email}</td>

              <td>
                {admin.statut === "ACTIF" ? "🟢 Actif" : "🔴 Inactif"}
              </td>

              <td>
                {admin.lastLogin
                  ? new Date(admin.lastLogin).toLocaleString("fr-FR")
                  : "Jamais connecté"}
              </td>

              <td>
                <button
                  className="admin-btn-view"
                  onClick={() => voirAdmin(admin)}
                >
                  Voir
                </button>

                {admin.statut === "ACTIF" ? (
  <button
    className="admin-btn-disable"
    onClick={() => toggleAdminStatut(admin)}
  >
    Désactiver
  </button>
) : (
  <button
    className="admin-btn-enable"
    onClick={() => toggleAdminStatut(admin)}
  >
    Activer
  </button>
)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4 className="admin-total">
        Nombre total : {filteredAdmins.length} administrateur(s)
      </h4>
    </div>
  );
};

export default AdminManagement;