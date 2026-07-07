import React, { useState, useEffect } from "react";
import * as api from "../api/endpoint";
import "./UserManagement.css";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
  try {
    const data = await api.getData("/users");

    const usersWithoutSuperAdmin = data.filter(
      (user) => user.role !== "SuperAdmin"
    );

    setUsers(usersWithoutSuperAdmin);

  } catch (err) {
    console.error(err);
    setError("Erreur lors du chargement des utilisateurs");
  } finally {
    setLoading(false);
  }
};

  const deleteUser = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) return;

    try {
      await api.deleteData(`/users/${id}`);
      setUsers((prev) => prev.filter((user) => user._id !== id));
    }catch (err) {
  console.error("ERREUR SUPPRESSION :", err);
  console.error("Réponse serveur :", err.response);

  alert(
    err.response?.data?.message ||
    err.message ||
    "Erreur lors de la suppression"
  );
}
  };

  // 🔥 AFFICHAGE PROPRE ET LISIBLE
  const handleView = (user) => {
    const base =
`Fiche utilisateur

Informations générales
Nom : ${user.fullName || ""}
Email : ${user.email || ""}
Rôle : ${user.role || ""}`;

    const detailsByRole = {
      Patient:
`
Informations patient
Date de naissance : ${user.patientDetails?.dateNaissance || "N/A"}
Sexe : ${user.patientDetails?.sexe || "N/A"}
Contact : ${user.patientDetails?.contact || "N/A"}`,

      Medecin:
`
Informations médecin
Téléphone : ${user.medecinDetails?.telephone || "N/A"}
Adresse du cabinet : ${user.medecinDetails?.adresseCabinet || "N/A"}`,

      Pharmacien:
`
Informations pharmacien
Nom de la pharmacie : ${user.pharmacienDetails?.nomPharmacie || "N/A"}
Adresse de la pharmacie : ${user.pharmacienDetails?.adressePharmacie || "N/A"}`,

      Assistant:
`
Informations assistant
Poste : ${user.assistantDetails?.poste || "N/A"}
Service ID : ${user.assistantDetails?.serviceId || "N/A"}`,

      Moderateur:
`
Informations modérateur
Sections modérées : ${user.moderatorDetails?.moderatedSections?.join(", ") || "Aucune"}`,

      Admin:
`
Informations administrateur
Code admin : ${user.adminDetails?.adminCode || "N/A"}
Poste de santé : ${user.adminDetails?.permissions?.join(", ") || "Aucune"}`,

      SuperAdmin:
`
Informations super administrateur
Code admin : ${user.adminDetails?.adminCode || "N/A"}
Permissions : ${user.adminDetails?.permissions?.join(", ") || "Aucune"}`
    };

    const details = base + (detailsByRole[user.role] || "");

    alert(details);
  };

  if (loading) return <p>Chargement des utilisateurs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="user-management">
      <h1>Gestion des utilisateurs</h1>

      <table className="user-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.fullName}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
               <button
  className="user-btn-view"
  onClick={() => handleView(user)}
>
  Voir
</button>

<button
  className="user-btn-delete"
  onClick={() => deleteUser(user._id)}
>
  Supprimer
</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserManagement;