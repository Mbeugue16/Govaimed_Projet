import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/endpoint";
import "./DossiersHopital.css";

const DossiersHopital = () => {
  const navigate = useNavigate();

  const [dossiers, setDossiers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    loadDossiers();
  }, []);

  const loadDossiers = async () => {
    try {
      const data = await api.getData("/dossiers-hopital");
      setDossiers(data);
    } catch (error) {
      console.error("Erreur :", error);
    } finally {
      setLoading(false);
    }
  };

  const dossiersFiltres = dossiers.filter((dossier) => {
    const patient = dossier.patient?.fullName?.toLowerCase() || "";
    const medecin = dossier.medecin?.fullName?.toLowerCase() || "";

    return (
      patient.includes(recherche.toLowerCase()) ||
      medecin.includes(recherche.toLowerCase())
    );
  });

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  return (
    <div className="dossiers-hopital">

      <div className="header">

        <h2>📁 Dossiers de votre hôpital</h2>

        <p>
          Tous les dossiers médicaux créés par les médecins de votre poste de santé.
        </p>

        <input
          type="text"
          placeholder="🔍 Rechercher un patient ou un médecin..."
          className="search-bar"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

      </div>

      <div className="cards-container">

        {dossiersFiltres.length === 0 ? (

          <h3>Aucun dossier trouvé.</h3>

        ) : (

          dossiersFiltres.map((dossier) => (

            <div
              className="dossier-card"
              key={dossier._id}
            >

              <div className="card-header">

                <h3>
                  📁 DOSSIER N°
                  {dossier._id.slice(-6).toUpperCase()}
                </h3>

                <span
                  className={`status ${
                    dossier.statut === "ACTIF"
                      ? "ouvert"
                      : "ferme"
                  }`}
                >
                  {dossier.statut}
                </span>

              </div>

              <div className="card-body">

                <p>
                  <strong>👤 Patient :</strong>{" "}
                  {dossier.patient?.fullName}
                </p>

                <p>
                  <strong>👨‍⚕️ Médecin :</strong>{" "}
                  {dossier.medecin?.fullName}
                </p>

                <p>
                  <strong>🏥 Poste de santé :</strong>{" "}
                  {dossier.medecin?.medecinDetails?.adresseCabinet}
                </p>

                <p>
                  <strong>📅 Date :</strong>{" "}
                  {new Date(dossier.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <strong>🩸 Groupe sanguin :</strong>{" "}
                  {dossier.groupeSanguin}
                </p>

                <p>
                  <strong>📝 Résumé :</strong>{" "}
                  {dossier.resumeMedical}
                </p>

              </div>

              <div className="card-footer">

                <button
                  className="btn-view"
                  onClick={() =>
                    navigate(`/admin/dossiers/${dossier._id}`)
                  }
                >
                  👁 Voir le dossier
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
};

export default DossiersHopital;