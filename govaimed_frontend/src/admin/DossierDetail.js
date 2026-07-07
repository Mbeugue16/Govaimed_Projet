import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as api from "../api/endpoint";
import "./DossierDetail.css";

const DossierDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDossier();
  }, []);

  const loadDossier = async () => {
    try {
      const data = await api.getData(`/dossiers/${id}`);
      setDossier(data);
    } catch (error) {
      console.error("Erreur récupération dossier :", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dossier-detail">
        <h2>Chargement...</h2>
      </div>
    );
  }

  if (!dossier) {
    return (
      <div className="dossier-detail">
        <h2>Dossier introuvable.</h2>

        <button
          className="btn-back"
          onClick={() => navigate(-1)}
        >
          ⬅ Retour
        </button>
      </div>
    );
  }

  return (
    <div className="dossier-detail">

      <div className="detail-header">
        <h2> Détail du dossier médical</h2>

        <p>
          Toutes les informations du dossier médical.
        </p>
      </div>

      <div className="detail-content">

        <div className="detail-row">
          <span className="detail-label"> Patient</span>
          <span className="detail-value">
            {dossier.patient?.fullName || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Email du patient</span>
          <span className="detail-value">
            {dossier.patient?.email || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Médecin</span>
          <span className="detail-value">
            {dossier.medecin?.fullName || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Poste de santé</span>
          <span className="detail-value">
            {dossier.medecin?.medecinDetails?.adresseCabinet ||
              "Non renseigné"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Groupe sanguin</span>
          <span className="detail-value">
            {dossier.groupeSanguin || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Antécédents</span>
          <span className="detail-value">
            {dossier.antecedents || "Aucun"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Allergies</span>
          <span className="detail-value">
            {dossier.allergies || "Aucune"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Résumé médical</span>
          <span className="detail-value">
            {dossier.resumeMedical || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Contact d'urgence</span>
          <span className="detail-value">
            {dossier.contactUrgence || "-"}
          </span>
        </div>

        <div className="detail-row">
          <span className="detail-label"> Date de création</span>
          <span className="detail-value">
            {new Date(dossier.createdAt).toLocaleDateString("fr-FR")}
          </span>
        </div>

      </div>

      <div className="detail-actions">

        <button
          className="btn-back"
          onClick={() => navigate(-1)}
        >
          ⬅ Retour
        </button>

        <button
          className="btn-print"
          onClick={() => window.print()}
        >
          🖨 Imprimer / PDF
        </button>

      </div>

    </div>
  );
};

export default DossierDetail;