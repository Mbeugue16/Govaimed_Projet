import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as api from "../api/endpoint";
import "./SuperAdminSpecialiteDetail.css";

const SuperAdminSpecialiteDetail = () => {
  const { specialite } = useParams();
  const specialiteDecodee = decodeURIComponent(specialite);

  const navigate = useNavigate();

  const [medecins, setMedecins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMedecins();
  }, []);

  const loadMedecins = async () => {
    try {
      const data = await api.getData(
        `/specialites/${specialiteDecodee}`
      );

      setMedecins(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Chargement...</h2>;
  }

  return (
    <div className="specialite-detail">

      <h1> {specialiteDecodee}</h1>

      <p className="subtitle">
        Liste des médecins spécialisés en {specialiteDecodee}
      </p>

      <table>
        <thead>
          <tr>
            <th>Médecin</th>
            <th>Hôpital</th>
            <th>Téléphone</th>
            <th>Email</th>
            <th>Statut</th>
          </tr>
        </thead>

        <tbody>
          {medecins.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty">
                Aucun médecin trouvé.
              </td>
            </tr>
          ) : (
            medecins.map((medecin) => (
              <tr key={medecin._id}>
                <td>{medecin.fullName}</td>
                <td>{medecin.medecinDetails?.adresseCabinet}</td>
                <td>{medecin.medecinDetails?.telephone}</td>
                <td>{medecin.email}</td>
                <td>{medecin.statut}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <button
        className="btn-back"
        onClick={() => navigate(-1)}
      >
        ⬅ Retour
      </button>

    </div>
  );
};

export default SuperAdminSpecialiteDetail;