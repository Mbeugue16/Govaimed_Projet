import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as api from "../api/endpoint";
import "./RendezVousDetail.css";

const RendezVousDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rendezvous, setRendezVous] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRendezVous();
  }, []);

  const loadRendezVous = async () => {
    try {
      const data = await api.getData(`/rendezvous/${id}`);
      setRendezVous(data);
    } catch (error) {
      console.error("Erreur :", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;
  }

  if (!rendezvous) {
    return <h2 style={{ textAlign: "center" }}>Rendez-vous introuvable.</h2>;
  }

  return (
    <div className="rdv-detail">

      <div className="rdv-header">
        <h2> Détail du rendez-vous</h2>

        <p>
          Consultez toutes les informations concernant ce rendez-vous.
        </p>
      </div>

      <div className="rdv-card">

        <div className="detail-row">
          <span className="label"> Patient</span>
          <span>{rendezvous.patientId?.fullName}</span>
        </div>

        <div className="detail-row">
          <span className="label"> Médecin</span>
          <span>{rendezvous.medecinId?.fullName}</span>
        </div>

        <div className="detail-row">
          <span className="label"> Service</span>
          <span>{rendezvous.serviceId?.nom}</span>
        </div>

        <div className="detail-row">
          <span className="label"> Date</span>
          <span>
            {new Date(rendezvous.dateRendezVous).toLocaleDateString()}
          </span>
        </div>

        <div className="detail-row">
          <span className="label"> Heure</span>
          <span>
            {new Date(rendezvous.dateRendezVous).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        <div className="detail-row">
          <span className="label"> Statut</span>
          <span>{rendezvous.statut}</span>
        </div>

        <div className="detail-row">
          <span className="label"> Motif</span>
          <span>{rendezvous.motif || "Non renseigné"}</span>
        </div>

        <div className="detail-row">
          <span className="label"> Créé le</span>
          <span>
            {new Date(rendezvous.createdAt).toLocaleDateString()}
          </span>
        </div>

        <div className="actions">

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

    </div>
  );
};

export default RendezVousDetail;