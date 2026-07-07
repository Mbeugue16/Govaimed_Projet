import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./SuperAdminStatistiques.css";

const SuperAdminStatistiques = () => {
  const [stats, setStats] = useState({
    utilisateurs: 0,
    hopitaux: 0,
    medecins: 0,
    patients: 0,
    dossiers: 0,
    rendezvous: 0,
  });
const [rolesStats, setRolesStats] = useState([]);
const [hopitauxStats, setHopitauxStats] = useState([]);
const [specialitesStats, setSpecialitesStats] = useState([]);
const roleColors = {
  "Patients": "#4CAF50",
  "Médecins": "#FFC107",
  "Pharmaciens": "#2196F3",
  "Assistants guichet": "#9C27B0",
  "Aide soignants": "#FF5722",
  "Stagiaires": "#795548",
  "Médiateurs numériques": "#00BCD4",
  "Modérateurs": "#607D8B",
  "Administrateurs": "#F44336",
  
};
  useEffect(() => {
    loadStats();
  }, []);

const loadStats = async () => {
  try {
    const users = await api.getData("/users");
    const dossiers = await api.getData("/dossiers");
    const rendezvous = await api.getData("/rendezvous");
    const usersWithoutSuperAdmin = users.filter(
  (u) => u.role !== "SuperAdmin"
);

    const patients = users.filter((u) => u.role === "Patient").length;
    const medecins = users.filter((u) => u.role === "Medecin").length;
    const pharmaciens = users.filter((u) => u.role === "Pharmacien").length;
    const assistants = users.filter((u) => u.role === "Assistant").length;
    const aideSoignants = users.filter((u) => u.role === "AideSoignant").length;
    const stagiaires = users.filter((u) => u.role === "Stagiaire").length;
    const mediateurs = users.filter((u) => u.role === "MediateurNumerique").length;
    const moderateurs = users.filter((u) => u.role === "Moderateur").length;
    const admins = users.filter((u) => u.role === "Admin").length;

    const hopitauxMap = {};

    users
      .filter((u) => u.role === "Medecin")
      .forEach((medecin) => {
        const hopital =
          medecin.medecinDetails?.posteSante ||
          medecin.medecinDetails?.adresseCabinet;

        if (!hopital) return;

        if (!hopitauxMap[hopital]) {
          hopitauxMap[hopital] = {
            nomHopital: hopital,
            dossiers: 0,
            medecins: 0,
          };
        }

        hopitauxMap[hopital].medecins += 1;
      });

    dossiers.forEach((dossier) => {
      const hopital =
        dossier.medecin?.medecinDetails?.posteSante ||
        dossier.medecin?.medecinDetails?.adresseCabinet;

      if (!hopital) return;

      if (!hopitauxMap[hopital]) {
        hopitauxMap[hopital] = {
          nomHopital: hopital,
          dossiers: 0,
          medecins: 0,
        };
      }

      hopitauxMap[hopital].dossiers += 1;
    });

    const hopitauxData = Object.values(hopitauxMap);
    setHopitauxStats(hopitauxData);

    const specialitesMap = {};

    users
      .filter((u) => u.role === "Medecin")
      .forEach((medecin) => {
        const specialite = medecin.medecinDetails?.specialite;

        if (!specialite) return;

        if (!specialitesMap[specialite]) {
          specialitesMap[specialite] = {
            specialite,
            medecins: 0,
          };
        }

        specialitesMap[specialite].medecins += 1;
      });

    setSpecialitesStats(Object.values(specialitesMap));

    setStats({
     utilisateurs: usersWithoutSuperAdmin.length,
    hopitaux: [
  ...new Set(
    usersWithoutSuperAdmin
      .map((u) =>
        (
          u.adminDetails?.hospitalName ||
          u.adminDetails?.permissions?.[0] ||
          u.medecinDetails?.posteSante ||
          u.medecinDetails?.adresseCabinet ||
          ""
        )
          .trim()
          .toLowerCase()
      )
      .filter(Boolean)
  ),
].length,
      medecins,
      patients,
      dossiers: dossiers.length,
      rendezvous: rendezvous.length,
    });

    setRolesStats([
      { role: "Patients", nombre: patients },
      { role: "Médecins", nombre: medecins },
      { role: "Pharmaciens", nombre: pharmaciens },
      { role: "Assistants guichet", nombre: assistants },
      { role: "Aide soignants", nombre: aideSoignants },
      { role: "Stagiaires", nombre: stagiaires },
      { role: "Médiateurs numériques", nombre: mediateurs },
      { role: "Modérateurs", nombre: moderateurs },
      { role: "Administrateurs", nombre: admins },
    ]);

  } catch (error) {
    console.error("Erreur statistiques :", error);
  }
};  return (
    <div className="superadmin-statistiques">
      <h1>Statistiques globales</h1>

      <p className="stat-subtitle">
        Vue générale de l’activité de la plateforme GovAiMed.
      </p>

      <div className="stats-cards">
        <div className="stat-card">
          <h3>Utilisateurs</h3>
          <p>{stats.utilisateurs}</p>
        </div>

        <div className="stat-card">
          <h3>Hôpitaux</h3>
          <p>{stats.hopitaux}</p>
        </div>

        <div className="stat-card">
          <h3>Médecins</h3>
          <p>{stats.medecins}</p>
        </div>

        <div className="stat-card">
          <h3>Patients</h3>
          <p>{stats.patients}</p>
        </div>

        <div className="stat-card">
          <h3>Dossiers</h3>
          <p>{stats.dossiers}</p>
        </div>

        <div className="stat-card">
          <h3>Rendez-vous</h3>
          <p>{stats.rendezvous}</p>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-box">
          <h2>Répartition des utilisateurs par rôle</h2>
          <div className="fake-pie">
            <div
  className="pie-circle"
  style={{
    background: `conic-gradient(
      ${rolesStats
        .filter((item) => item.nombre > 0)
        .map((item, index) => {
          const total = stats.utilisateurs || 1;

          const debut = rolesStats
            .slice(0, index)
            .reduce((sum, r) => sum + r.nombre, 0);

          const start = (debut / total) * 100;
          const end = ((debut + item.nombre) / total) * 100;

          return `${roleColors[item.role]} ${start}% ${end}%`;
        })
        .join(", ")}
    )`,
  }}
></div>
          <ul className="pie-legend">
  {rolesStats
    .filter((item) => item.nombre > 0)
    .map((item) => (
      <li key={item.role}>
        <div
          className="legend-color"
          style={{ background: roleColors[item.role] }}
        ></div>

        <span className="legend-role">
          {item.role}
        </span>

        <strong>{item.nombre}</strong>
      </li>
    ))}
</ul>
          </div>
        </div>

        <div className="chart-box">
          <h2>Activité par hôpital</h2>
          <div className="bar-chart">
  {hopitauxStats.length === 0 ? (
    <p className="empty-chart">Aucune donnée</p>
  ) : (
    hopitauxStats.slice(0, 5).map((hopital) => {
      const maxDossiers = Math.max(
  ...hopitauxStats.map((h) => h.dossiers || 0),
  1
);

const hauteur = ((hopital.dossiers || 0) / maxDossiers) * 100;

      return (
        <div className="bar-item" key={hopital.nomHopital}>
          <div
            className="bar"
            style={{ height: `${hauteur}%` }}
         title={`${hopital.nomHopital} : ${hopital.dossiers} dossier(s)`}
          ></div>

          <span>{hopital.nomHopital}</span>
        </div>
      );
    })
  )}
</div>
        </div>

        <div className="chart-box">
  <h2>Médecins par spécialité</h2>

  <div className="horizontal-bars">

    {specialitesStats.length === 0 ? (
      <p className="empty-chart">
        Aucune spécialité disponible
      </p>
    ) : (
      specialitesStats.map((specialite) => {

        const maxMedecins = Math.max(
          ...specialitesStats.map((s) => s.medecins),
          1
        );

        const largeur =
          (specialite.medecins / maxMedecins) * 100;

        return (
          <div
            key={specialite.specialite}
            className="horizontal-item"
          >
            <span>{specialite.specialite}</span>

            <b
              style={{ width: `${largeur}%` }}
              title={`${specialite.medecins} médecin(s)`}
            ></b>

            <small>{specialite.medecins}</small>
          </div>
        );

      })
    )}

  </div>

</div>
      </div>

      <div className="stat-table-section">
        <h2>Répartition par rôle</h2>

        <table>
          <thead>
  <tr>
    <th>Rôle</th>
    <th>Nombre total</th>
    <th>Pourcentage</th>
  </tr>
</thead>

         <tbody>
  {rolesStats.map((item) => (
    <tr key={item.role}>
      <td className="role-cell">
  <span
    className="role-color"
    style={{ backgroundColor: roleColors[item.role] }}
  ></span>

  {item.role}
</td>
      <td>{item.nombre}</td>
      <td>
        {stats.utilisateurs > 0
          ? ((item.nombre / stats.utilisateurs) * 100).toFixed(1) + "%"
          : "0%"}
      </td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
    </div>
  );
};

export default SuperAdminStatistiques;