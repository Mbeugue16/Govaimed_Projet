import React, { useEffect, useState } from "react";
import * as api from "../api/endpoint";
import "./SuperAdminDossiers.css";
import { useNavigate } from "react-router-dom";



const SuperAdminDossiers = () => {

    const navigate = useNavigate();
  const [dossiers, setDossiers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadDossiers();
  }, []);

  const loadDossiers = async () => {
    try {
      const data = await api.getData("/dossiers");
      setDossiers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const dossiersFiltres = dossiers.filter((dossier) =>
    (
      dossier.patient?.fullName ||
      dossier.patientId?.fullName ||
      ""
    )
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;
  }

  return (
    <div className="superadmin-dossiers">

      <h1>Tous les dossiers médicaux</h1>

      <p>
        Nombre total : <strong>{dossiersFiltres.length}</strong>
      </p>

      <input
        type="text"
        placeholder="Rechercher un patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Médecin</th>
            <th>Date</th>
            <th>Spécialité</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {dossiersFiltres.length === 0 ? (
            <tr>
              <td colSpan="5">
                Aucun dossier trouvé.
              </td>
            </tr>
          ) : (
            dossiersFiltres.map((dossier) => (
              <tr key={dossier._id}>
                <td>
                  {dossier.patient?.fullName ||
                    dossier.patientId?.fullName}
                </td>

                <td>
                  {dossier.medecin?.fullName ||
                    dossier.medecinId?.fullName}
                </td>

                <td>
                  {new Date(dossier.createdAt).toLocaleDateString()}
                </td>

                <td>
                  {dossier.medecin?.medecinDetails?.specialite ||
                    "Non renseignée"}
                </td>

                <td>
                 <button
  className="btn-view"
  onClick={() => navigate(`/superadmin/dossiers/${dossier._id}`)}
>
  👁 Voir
</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
};

export default SuperAdminDossiers;